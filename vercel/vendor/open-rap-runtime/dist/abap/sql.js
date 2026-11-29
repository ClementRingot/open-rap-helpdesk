/**
 * The database of the ABAP SQL of the behavior pools (decision D26): a database client of
 * @abaplint/runtime over the transaction of the running LUW. It reads anywhere and writes in the
 * saver only (save_modified of a BO with additional or unmanaged save).
 *
 * @abaplint/transpiler turns a SELECT into SQL text with its values in ABAP form (dates
 * `YYYYMMDD`, UUIDs as hexadecimal digits) and a few ABAP keywords (`UP TO n ROWS`, `EQ`,
 * `ORDER BY PRIMARY KEY`). The tables and CDS entities are read through the views of the ABAP SQL
 * schema, whose columns hold the ABAP form (generated with the database schema); the text is
 * translated to PostgreSQL here. Each statement runs in a savepoint: a failing SELECT leaves the
 * LUW's transaction usable.
 */
import { sql } from "kysely";
import { ABAP_SQL_SCHEMA } from "@open-rap/model";
import { withSavepoint } from "../db/database.js";
export class AbapSqlError extends Error {
}
const WORD = /[A-Za-z0-9_$#]/;
function tokenize(text) {
    const tokens = [];
    let i = 0;
    while (i < text.length) {
        const c = text[i];
        if (c === "'" || c === '"') {
            let j = i + 1;
            while (j < text.length && !(text[j] === c && text[j + 1] !== c)) {
                j += text[j] === c ? 2 : 1;
            }
            if (j >= text.length) {
                throw new AbapSqlError(`unterminated ${c === "'" ? "literal" : "identifier"} in ${text}`);
            }
            const value = text.slice(i, j + 1);
            tokens.push(c === "'" ? { kind: "literal", text: value } : { kind: "identifier", text: value.toLowerCase() });
            i = j + 1;
        }
        else if (/\s/.test(c)) {
            let j = i;
            while (j < text.length && /\s/.test(text[j])) {
                j++;
            }
            tokens.push({ kind: "space", text: " " });
            i = j;
        }
        else if (WORD.test(c)) {
            let j = i;
            while (j < text.length && (WORD.test(text[j]) || (text[j] === "." && /\d/.test(c) && /\d/.test(text[j + 1] ?? "")))) {
                j++;
            }
            tokens.push({ kind: "word", text: text.slice(i, j) });
            i = j;
        }
        else {
            tokens.push({ kind: "symbol", text: c });
            i++;
        }
    }
    return tokens;
}
const COMPARISONS = { EQ: "=", NE: "<>", LT: "<", LE: "<=", GT: ">", GE: ">=" };
const ORDER = { ASCENDING: "ASC", DESCENDING: "DESC" };
const SCHEMA = `"${ABAP_SQL_SCHEMA}"`;
/**
 * Translates the SQL of the transpiler to PostgreSQL: `UP TO n ROWS` → `LIMIT n` (none for 0),
 * `ORDER BY PRIMARY KEY` → the key columns, `ASCENDING`/`DESCENDING`, the comparison keywords,
 * `alias~field`, identifiers in lower case (ABAP is case-insensitive, the views use lower case).
 * Only the views of the ABAP SQL schema can be read.
 */
export function translateSelect(text, primaryKey = []) {
    const tokens = tokenize(text);
    const word = (t, value) => t?.kind === "word" && t.text.toUpperCase() === value;
    const significant = (from) => {
        let j = from;
        while (tokens[j]?.kind === "space") {
            j++;
        }
        return j;
    };
    let limit = 0;
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.kind === "symbol" && t.text === "~") {
            out.push({ kind: "symbol", text: "." });
            continue;
        }
        if (t.kind !== "word") {
            out.push(t);
            continue;
        }
        const upper = t.text.toUpperCase();
        if (upper === "UP") {
            const to = significant(i + 1);
            const n = significant(to + 1);
            const rows = significant(n + 1);
            if (word(tokens[to], "TO") && /^\d+$/.test(tokens[n]?.text ?? "") && word(tokens[rows], "ROWS")) {
                limit = Number(tokens[n]?.text);
                i = rows;
                continue;
            }
        }
        if (upper === "ORDER") {
            const by = significant(i + 1);
            const next = significant(by + 1);
            if (word(tokens[by], "BY") && word(tokens[next], "ORDER")) {
                // OPEN CURSOR … ORDER BY: the transpiler writes the keywords twice
                i = by;
                continue;
            }
            const key = significant(next + 1);
            if (word(tokens[by], "BY") && word(tokens[next], "PRIMARY") && word(tokens[key], "KEY")) {
                if (primaryKey.length > 0) {
                    out.push({ kind: "word", text: `ORDER BY ${primaryKey.map((k) => `"${k.toLowerCase().replace(/"/g, '""')}"`).join(", ")}` });
                }
                i = key;
                continue;
            }
        }
        if (upper === "FROM" || upper === "JOIN") {
            const source = significant(i + 1);
            const dot = tokens[source + 1];
            if (tokens[source]?.text !== SCHEMA || dot?.text !== ".") {
                const name = tokens.slice(source, source + 3).map((x) => x.text).join("");
                throw new AbapSqlError(`ABAP SQL: ${name} is not a table or a CDS entity of the application`);
            }
        }
        const replaced = COMPARISONS[upper] ?? ORDER[upper];
        out.push(replaced === undefined ? t : { kind: "word", text: replaced });
    }
    const translated = out
        .filter((t, n) => t.kind !== "space" || out[n - 1]?.kind !== "space")
        .map((t) => t.text)
        .join("")
        .trim();
    return limit > 0 ? `${translated} LIMIT ${limit}` : translated;
}
/** A condition or SET list of the transpiler's ABAP SQL as PostgreSQL (identifiers, `~`, EQ…). */
export function translateFragment(text) {
    return tokenize(text)
        .map((t) => {
        if (t.kind === "symbol" && t.text === "~") {
            return ".";
        }
        return t.kind === "word" ? (COMPARISONS[t.text.toUpperCase()] ?? t.text) : t.text;
    })
        .join("")
        .trim();
}
/** The view of a table in the ABAP SQL schema, as `abap.buildDbTableName` gives it. */
function viewOf(table) {
    const prefix = `${SCHEMA}.`;
    if (!table.toLowerCase().startsWith(prefix)) {
        throw new AbapSqlError(`ABAP SQL: ${table} is not a table of the application`);
    }
    return `${prefix}${table.slice(prefix.length).toLowerCase()}`;
}
/** A value of a result row as @abaplint/runtime sets it into ABAP data objects. */
function abapValue(value) {
    if (value === null || value === undefined) {
        return null;
    }
    if (typeof value === "number" || typeof value === "string") {
        return value;
    }
    if (typeof value === "boolean") {
        return value ? "X" : "";
    }
    if (typeof value === "bigint") {
        return value.toString();
    }
    if (value instanceof Uint8Array) {
        return Buffer.from(value).toString("hex").toUpperCase();
    }
    return String(value);
}
const READ_ONLY = "ABAP SQL writes are only possible in save_modified (with additional or unmanaged save): the RAP runtime writes the business objects, the handlers change them with EML";
/**
 * The DEFAULT database connection of the transpiled code (`DatabaseClient` of @abaplint/runtime).
 * `luw` gives the transaction of the running LUW. The writes go to the views of the ABAP SQL
 * schema, whose triggers write the tables (values converted back from their ABAP form).
 */
export class AbapSqlClient {
    luw;
    name = "postgres";
    constructor(luw) {
        this.luw = luw;
    }
    connection() {
        return this.luw().db;
    }
    /** A write of the saver: sy-subrc 4 when no row is affected or the key exists (INSERT). */
    async write(text) {
        const { db, writable } = this.luw();
        if (!writable) {
            throw new AbapSqlError(READ_ONLY);
        }
        try {
            const result = await withSavepoint(db, () => sql.raw(text).execute(db));
            const dbcnt = Number(result.numAffectedRows ?? 0n);
            return { subrc: dbcnt > 0 ? 0 : 4, dbcnt };
        }
        catch (error) {
            if (error.code === "23505") {
                return { subrc: 4, dbcnt: 0 };
            }
            throw error;
        }
    }
    async connect() { }
    async disconnect() { }
    /** The LUW owns the transaction: nothing to begin. */
    async beginTransaction() { }
    /** COMMIT WORK: the RAP runtime ends the LUW, a handler cannot (a runtime error in RAP too). */
    async commit() {
        throw new AbapSqlError("COMMIT WORK is not allowed in a behavior pool: the RAP runtime ends the LUW");
    }
    async rollback() {
        throw new AbapSqlError("ROLLBACK WORK is not allowed in a behavior pool: the RAP runtime ends the LUW");
    }
    /** Native SQL (EXEC SQL, ADBC): not available. */
    async execute() {
        throw new AbapSqlError("native SQL is not available in a behavior pool");
    }
    async insert(options) {
        const columns = options.columns.map((c) => `"${c.toLowerCase().replace(/"/g, '""')}"`).join(", ");
        return this.write(`INSERT INTO ${viewOf(options.table)} (${columns}) VALUES (${options.values.join(", ")})`);
    }
    async update(options) {
        const where = options.where.trim() === "" ? "" : ` WHERE ${translateFragment(options.where)}`;
        return this.write(`UPDATE ${viewOf(options.table)} SET ${options.set.map(translateFragment).join(", ")}${where}`);
    }
    async delete(options) {
        if (options.where.trim() === "") {
            // DELETE dbtab FROM @wa reaches the database without its row (a transpiler defect): refused
            throw new AbapSqlError(`ABAP SQL: DELETE on ${options.table} without a condition is not supported`);
        }
        return this.write(`DELETE FROM ${viewOf(options.table)} WHERE ${translateFragment(options.where)}`);
    }
    async select(options) {
        const text = translateSelect(options.select, options.primaryKey);
        const db = this.connection();
        const result = await withSavepoint(db, () => sql.raw(text).execute(db));
        return { rows: result.rows.map((row) => Object.fromEntries(Object.entries(row).map(([name, value]) => [name, abapValue(value)]))) };
    }
    /** OPEN CURSOR: the result is read at once, FETCH hands it out package by package. */
    async openCursor(options) {
        const { rows } = await this.select(options);
        let position = 0;
        return {
            fetchNextCursor: async (size) => {
                const count = size > 0 ? size : rows.length - position;
                const part = rows.slice(position, position + count);
                position += part.length;
                return { rows: part };
            },
            closeCursor: async () => {
                position = rows.length;
            },
        };
    }
}
//# sourceMappingURL=sql.js.map