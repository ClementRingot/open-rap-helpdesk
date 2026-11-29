/**
 * Reads: OData query options → parameterized SQL on the views of the CDS entities (decision D4).
 * Identifiers come from the model (white list), values are bound parameters.
 */
import { sql } from "kysely";
import { HIERARCHY_PROPERTIES, STATE_MESSAGES } from "@open-rap/model";
import { fromSql, literalToCanonical, toSql } from "../values.js";
import { badRequest, notImplemented, ODataError } from "./errors.js";
import { abapLanguage } from "../abap/bridge.js";
import { currentLanguage, currentParameters, currentReader } from "./access.js";
import { DEPENDENT_ETAG } from "./json.js";
import { allLevels, ancestors, buildForest, descendants, orderSiblings, topLevels } from "./hierarchy.js";
/** The deepest nesting of $expand (D82). */
export const MAX_EXPAND_DEPTH = 5;
const MAX_PAGE_SIZE = 5000;
function escapeLike(value) {
    return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}
export class ReadEngine {
    service;
    db;
    access;
    /** The query classes of the custom entities (D43), when the application has a RAP runtime. */
    queries;
    /** Scopes on custom entities: the SQL placeholder stands for a condition given to the query class. */
    customScopes = new WeakMap();
    /** D103: views use the user or the language of the request ($session.user, system_language). */
    session;
    constructor(service, db, 
    /** The access controls (DCL) of the entities, for the user of the request (D35). */
    access) {
        this.service = service;
        this.db = db;
        this.access = access;
        this.session = /"kind":"session","variable":"(user|system_language)"/.test(JSON.stringify(service.model.entities));
    }
    /**
     * Runs a query of a read: when views read $session.user or system_language (D103), in a
     * transaction where rapt.user and rapt.language are those of the request.
     */
    async run(query) {
        const db = this.db();
        const parameters = currentParameters();
        if (!this.session && parameters.length === 0) {
            return query(db);
        }
        // D107: the parameters of a parameterized view, with the user and the language (D103)
        const configs = [sql `set_config('rapt.user', ${currentReader()?.abapName ?? ""}, true)`, sql `set_config('rapt.language', ${abapLanguage(currentLanguage() ?? "en")}, true)`, ...parameters.map(([name, value]) => sql `set_config(${name}, ${value}, true)`)];
        const settings = sql `SELECT ${sql.join(configs)}`;
        if (db.isTransaction) {
            await settings.execute(db);
            return query(db);
        }
        return db.transaction().execute(async (trx) => {
            await settings.execute(trx);
            return query(trx);
        });
    }
    // -------------------------------------------------------------------------------------------
    // custom entities (D43)
    customScope(cond) {
        const placeholder = sql `TRUE`;
        this.customScopes.set(placeholder, cond);
        return placeholder;
    }
    customQueries() {
        if (this.queries === undefined) {
            throw new ODataError(500, "NO_QUERY_RUNTIME", "custom entities are read by their query class: the application has no ABAP runtime");
        }
        return this.queries;
    }
    /** Equalities on properties, as a condition on the elements of the custom entity. */
    equalities(info, properties, values) {
        const items = properties.map((p, i) => ({ kind: "cmp", name: this.service.property(info, p).field.name, op: "eq", value: values[i] ?? null }));
        return items.length === 1 ? items[0] : { kind: "and", items };
    }
    scopeConditions(scope) {
        return scope.map((s) => {
            const cond = this.customScopes.get(s);
            if (cond === undefined) {
                throw notImplemented("A condition in SQL on a custom entity");
            }
            return cond;
        });
    }
    async customCollection(info, options, scope, withCount) {
        const needed = this.neededForExpand(info, options.expand);
        const properties = this.selectedProperties(info, options, needed);
        const scoped = this.scopeConditions(scope);
        const filter = options.filter === undefined ? undefined : this.customQueries().condition(info, options.filter);
        const top = Math.min(options.top ?? MAX_PAGE_SIZE, MAX_PAGE_SIZE);
        const result = await this.customQueries().select(info, {
            ...(filter === undefined ? {} : { filter }),
            scope: scoped,
            ...(options.orderby === undefined ? {} : { orderby: options.orderby }),
            ...(options.search === undefined ? {} : { search: options.search }),
            top,
            skip: options.skip ?? 0,
            count: withCount,
            data: true,
            properties,
        });
        const rows = result.rows;
        const read = { rows };
        if (withCount && result.total !== undefined) {
            read.count = result.total;
        }
        await this.expand(info, rows, options.expand);
        return read;
    }
    async customExpand(rows, target, navigation, item, properties, needed) {
        const targetFields = navigation.on.map((p) => p.target);
        const tuples = rows.map((r) => navigation.on.map((p) => r[p.source]));
        const distinct = [...new Map(tuples.map((t) => [JSON.stringify(t), t])).values()].filter((t) => t.every((v) => v !== null));
        let matches = [];
        if (distinct.length > 0) {
            const scope = distinct.length === 1 ? this.equalities(target, targetFields, distinct[0] ?? []) : { kind: "or", items: distinct.map((t) => this.equalities(target, targetFields, t)) };
            const filter = item.options.filter === undefined ? undefined : this.customQueries().condition(target, item.options.filter);
            const result = await this.customQueries().select(target, {
                ...(filter === undefined ? {} : { filter }),
                scope: [scope],
                ...(item.options.orderby === undefined ? {} : { orderby: item.options.orderby }),
                count: false,
                data: true,
                properties,
            });
            matches = result.rows;
        }
        for (const row of rows) {
            const all = matches.filter((m) => navigation.on.every((p) => m[p.target] === row[p.source]));
            const skip = item.options.skip ?? 0;
            const mine = all.slice(skip, item.options.top === undefined ? undefined : skip + item.options.top);
            row[navigation.name] = navigation.collection ? mine.map((m) => strip(m, properties, needed)) : mine[0] === undefined ? null : strip(mine[0], properties, needed);
            if (navigation.collection && item.options.count === true) {
                row[`${navigation.name}@odata.count`] = all.length;
            }
        }
    }
    // -------------------------------------------------------------------------------------------
    // expressions
    column(info, alias, path) {
        // a member of the variable of a lambda (D82): the instance of the collection
        const scope = path.length > 1 ? this.lambdas.get(path[0]) : undefined;
        if (scope !== undefined) {
            return this.column(scope.info, scope.alias, path.slice(1));
        }
        if (path.length === 1) {
            const name = path[0];
            const { property, field } = this.service.property(info, name);
            return { sql: this.propertySql(info, alias, property.name), abap: field.type, edm: property.edm };
        }
        if (path.length === 2) {
            // a to-one navigation: scalar sub-query on the target view
            const { navigation, target } = this.service.navigationTarget(info, path[0]);
            if (navigation.collection) {
                throw notImplemented(`The collection navigation ${navigation.name} in an expression (use any/all)`);
            }
            const { property, field } = this.service.property(target, path[1]);
            const inner = `${alias}_${navigation.name.replace(/\W/g, "")}`;
            const conditions = this.joinConditions(navigation, inner, alias);
            const visible = this.draftVisibility(target, inner);
            if (visible !== undefined) {
                conditions.push(visible);
            }
            // the access controls of the target (D82)
            const access = this.accessCondition(target, inner);
            if (access !== undefined) {
                conditions.push(access);
            }
            return {
                sql: sql `(SELECT ${this.propertySql(target, inner, property.name)} FROM ${sql.table(target.view)} AS ${sql.id(inner)} WHERE ${sql.join(conditions, sql ` AND `)} LIMIT 1)`,
                abap: field.type,
                edm: property.edm,
            };
        }
        throw notImplemented(`The path ${path.join("/")}`);
    }
    operand(info, alias, expr) {
        switch (expr.kind) {
            case "member":
                return this.column(info, alias, expr.path);
            case "literal":
                return { sql: sql `${expr.literal.value}`, literal: expr.literal };
            case "call":
                return this.call(info, alias, expr.name, expr.args);
            default:
                return { sql: this.condition(info, alias, expr), edm: { type: "Edm.Boolean" } };
        }
    }
    /** A literal bound to the type of the other side of a comparison. */
    bind(side, other, name) {
        if (side.literal === undefined) {
            return side.sql;
        }
        if (other.abap !== undefined && other.edm !== undefined) {
            const canonical = literalToCanonical(other.abap, other.edm, side.literal, name);
            return sql `${toSql(other.abap, canonical)}`;
        }
        if (other.edm?.type === "Edm.Int32") {
            return sql `${Number(side.literal.value)}`;
        }
        return sql `${side.literal.value}`;
    }
    stringArgument(info, alias, expr, fn) {
        if (expr === undefined) {
            throw badRequest(`${fn}: missing argument`);
        }
        const typed = this.operand(info, alias, expr);
        if (typed.literal !== undefined) {
            if (typed.literal.type !== "string") {
                throw badRequest(`${fn}: the argument must be a string`);
            }
            return sql `${typed.literal.value}`;
        }
        return typed.edm?.type === "Edm.String" ? typed.sql : sql `CAST(${typed.sql} AS text)`;
    }
    likePattern(info, alias, expr, fn, prefix, suffix) {
        if (expr?.kind !== "literal" || expr.literal.type !== "string") {
            const value = this.stringArgument(info, alias, expr, fn);
            return sql `${prefix} || replace(replace(replace(${value}, '\\', '\\\\'), '%', '\\%'), '_', '\\_') || ${suffix}`;
        }
        return sql `${`${prefix}${escapeLike(String(expr.literal.value))}${suffix}`}`;
    }
    call(info, alias, name, args) {
        const string = (i) => this.stringArgument(info, alias, args[i], name);
        const any = (i) => {
            const arg = args[i];
            if (arg === undefined) {
                throw badRequest(`${name}: missing argument ${i + 1}`);
            }
            return this.operand(info, alias, arg);
        };
        const int = { type: "Edm.Int32" };
        switch (name) {
            case "contains":
                return { sql: sql `(${string(0)} LIKE ${this.likePattern(info, alias, args[1], name, "%", "%")} ESCAPE '\\')`, edm: { type: "Edm.Boolean" } };
            case "startswith":
                return { sql: sql `(${string(0)} LIKE ${this.likePattern(info, alias, args[1], name, "", "%")} ESCAPE '\\')`, edm: { type: "Edm.Boolean" } };
            case "endswith":
                return { sql: sql `(${string(0)} LIKE ${this.likePattern(info, alias, args[1], name, "%", "")} ESCAPE '\\')`, edm: { type: "Edm.Boolean" } };
            case "tolower":
                return { sql: sql `lower(${string(0)})`, edm: { type: "Edm.String" } };
            case "toupper":
                return { sql: sql `upper(${string(0)})`, edm: { type: "Edm.String" } };
            case "trim":
                return { sql: sql `btrim(${string(0)})`, edm: { type: "Edm.String" } };
            case "length":
                return { sql: sql `char_length(${string(0)})`, edm: int };
            case "indexof":
                return { sql: sql `(strpos(${string(0)}, ${string(1)}) - 1)`, edm: int };
            case "concat":
                return { sql: sql `(${string(0)} || ${string(1)})`, edm: { type: "Edm.String" } };
            case "substring": {
                const start = any(1);
                const length = args[2] === undefined ? undefined : any(2);
                return {
                    sql: length === undefined ? sql `substr(${string(0)}, ${this.bind(start, { sql: sql ``, edm: int }, name)} + 1)` : sql `substr(${string(0)}, ${this.bind(start, { sql: sql ``, edm: int }, name)} + 1, ${this.bind(length, { sql: sql ``, edm: int }, name)})`,
                    edm: { type: "Edm.String" },
                };
            }
            case "year":
            case "month":
            case "day":
            case "hour":
            case "minute":
            case "second": {
                const value = any(0);
                return { sql: sql `CAST(EXTRACT(${sql.raw(name.toUpperCase())} FROM ${value.sql}) AS integer)`, edm: int };
            }
            case "now":
                return { sql: sql `now()`, edm: { type: "Edm.DateTimeOffset", precision: 7 }, abap: { kind: "timestampl" } };
            default:
                throw notImplemented(`The function ${name}`);
        }
    }
    condition(info, alias, expr) {
        switch (expr.kind) {
            case "binary": {
                if (expr.op === "and" || expr.op === "or") {
                    const left = this.condition(info, alias, expr.left);
                    const right = this.condition(info, alias, expr.right);
                    return expr.op === "and" ? sql `(${left} AND ${right})` : sql `(${left} OR ${right})`;
                }
                const left = this.operand(info, alias, expr.left);
                const right = this.operand(info, alias, expr.right);
                const name = expr.left.kind === "member" ? expr.left.path.join("/") : expr.right.kind === "member" ? expr.right.path.join("/") : "";
                if (right.literal?.type === "null" || left.literal?.type === "null") {
                    const other = right.literal?.type === "null" ? left : right;
                    if (expr.op === "eq")
                        return sql `(${other.sql} IS NULL)`;
                    if (expr.op === "ne")
                        return sql `(${other.sql} IS NOT NULL)`;
                    throw badRequest(`null can only be compared with eq or ne`);
                }
                const l = this.bind(left, right, name);
                const r = this.bind(right, left, name);
                const op = { eq: "=", ne: "<>", gt: ">", ge: ">=", lt: "<", le: "<=" }[expr.op];
                if (expr.op === "ne") {
                    // OData: ne is true when the property is null and the literal is not
                    return sql `(${l} IS DISTINCT FROM ${r})`;
                }
                return sql `(${l} ${sql.raw(op)} ${r})`;
            }
            case "not":
                return sql `(NOT ${this.condition(info, alias, expr.operand)})`;
            case "in": {
                const operand = this.operand(info, alias, expr.operand);
                const values = expr.list.map((item) => this.bind(this.operand(info, alias, item), operand, ""));
                return values.length === 0 ? sql `FALSE` : sql `(${operand.sql} IN (${sql.join(values)}))`;
            }
            case "call": {
                const typed = this.call(info, alias, expr.name, expr.args);
                if (typed.edm?.type !== "Edm.Boolean") {
                    throw badRequest(`${expr.name} does not return a boolean`);
                }
                return typed.sql;
            }
            case "member": {
                const typed = this.column(info, alias, expr.path);
                if (typed.edm?.type !== "Edm.Boolean") {
                    throw badRequest(`${expr.path.join("/")} is not a boolean`);
                }
                return sql `(${typed.sql} = TRUE)`;
            }
            case "literal":
                if (expr.literal.type === "bool") {
                    return expr.literal.value === true ? sql `TRUE` : sql `FALSE`;
                }
                throw badRequest("A literal is not a condition");
            case "lambda":
                return this.lambda(info, alias, expr);
        }
    }
    /**
     * `nav/any(v: …)`, `nav/all(v: …)` (D82): EXISTS on the view of the collection, with the join of
     * the navigation, the drafts of the user and the access controls of the target; members of `v`
     * are the instance of the collection, the others the instance of the query ($it).
     */
    lambda(info, alias, expr) {
        if (expr.path.length !== 1) {
            throw notImplemented(`${expr.op} on the path ${expr.path.join("/")}`);
        }
        const { navigation, target } = this.service.navigationTarget(info, expr.path[0]);
        if (!navigation.collection) {
            throw badRequest(`${navigation.name} is not a collection: ${expr.op} applies to collections`);
        }
        if (target.entity.kind === "custom") {
            throw notImplemented(`${expr.op} on a custom entity`);
        }
        const inner = `${alias}_l${++this.lambdaCount}`;
        const conditions = this.joinConditions(navigation, inner, alias);
        const visible = this.draftVisibility(target, inner);
        if (visible !== undefined) {
            conditions.push(visible);
        }
        const access = this.accessCondition(target, inner);
        if (access !== undefined) {
            conditions.push(access);
        }
        let predicate;
        if (expr.predicate !== undefined && expr.variable !== undefined) {
            if (this.lambdas.has(expr.variable)) {
                throw badRequest(`The lambda variable ${expr.variable} is already used`);
            }
            this.lambdas.set(expr.variable, { info: target, alias: inner });
            try {
                predicate = this.condition(info, alias, expr.predicate);
            }
            finally {
                this.lambdas.delete(expr.variable);
            }
        }
        const from = sql `FROM ${sql.table(target.view)} AS ${sql.id(inner)}`;
        if (expr.op === "any") {
            if (predicate !== undefined)
                conditions.push(predicate);
            return sql `EXISTS (SELECT 1 ${from} WHERE ${sql.join(conditions, sql ` AND `)})`;
        }
        if (predicate === undefined) {
            throw badRequest("all needs a lambda expression: all(v: …)");
        }
        // all: no instance where the predicate is not true (an empty collection is true)
        conditions.push(sql `NOT COALESCE(${predicate}, FALSE)`);
        return sql `NOT EXISTS (SELECT 1 ${from} WHERE ${sql.join(conditions, sql ` AND `)})`;
    }
    /** `$search`: every term must be found in one of the search fields (case-insensitive). */
    search(info, alias, text) {
        const fields = info.set.searchFields.length > 0 ? info.set.searchFields : [];
        if (!info.set.searchable || fields.length === 0) {
            throw badRequest(`${info.set.name} does not support $search`);
        }
        const terms = (text.match(/"[^"]*"|\S+/g) ?? []).map((t) => t.replace(/^"|"$/g, "")).filter((t) => t !== "" && t !== "AND" && t !== "OR");
        if (terms.length === 0) {
            return sql `TRUE`;
        }
        const perTerm = terms.map((term) => {
            const pattern = `%${escapeLike(term)}%`;
            return sql `(${sql.join(fields.map((f) => sql `CAST(${sql.ref(`${alias}.${f}`)} AS text) ILIKE ${pattern} ESCAPE '\\'`), sql ` OR `)})`;
        });
        return sql.join(perTerm, sql ` AND `);
    }
    // -------------------------------------------------------------------------------------------
    // queries
    /** The condition of the access controls of the entity for the user of the request, if any. */
    accessCondition(info, alias) {
        const fieldOf = (entity, name) => {
            const field = entity.fields.find((f) => f.name === name) ?? entity.fields.find((f) => f.name.toLowerCase() === name.toLowerCase());
            if (field === undefined) {
                throw new Error(`access control: ${entity.name} has no element ${name}`);
            }
            return field;
        };
        return this.access?.condition(info.entity.name, (element) => {
            const [association, name] = element.split(".");
            if (name === undefined) {
                const field = fieldOf(info.entity, element);
                return { sql: sql.ref(`${alias}.${field.name}`), type: field.type };
            }
            // a path through a to-one association (_Travel.AgencyID): scalar sub-query on the target view
            const { navigation, target } = this.service.navigationTarget(info, association);
            const field = fieldOf(target.entity, name);
            const inner = `${alias}_dcl_${association.replace(/\W/g, "")}`;
            const conditions = navigation.on.map((p) => sql `${sql.ref(`${inner}.${p.target}`)} = ${sql.ref(`${alias}.${p.source}`)}`);
            return {
                sql: sql `(SELECT ${sql.ref(`${inner}.${field.name}`)} FROM ${sql.table(target.view)} AS ${sql.id(inner)} WHERE ${sql.join(conditions, sql ` AND `)} LIMIT 1)`,
                type: field.type,
            };
        });
    }
    /** The variables of the lambdas being translated (D82). */
    lambdas = new Map();
    lambdaCount = 0;
    /** Drafts (D54): the active instances, and the drafts in process by the user (or shared with them, D59). */
    draftVisibility(info, alias) {
        if (info.entity.draft === undefined || "admin" in info.entity.draft) {
            return undefined;
        }
        const user = currentReader()?.abapName ?? "";
        return sql `(${sql.ref(`${alias}.IsActiveEntity`)} OR EXISTS (SELECT 1 FROM "rapt_draft_admin" "dra" WHERE "dra"."DraftUUID" = ${sql.ref(`${alias}.DraftUUID`)} AND ("dra"."InProcessByUser" = ${user} OR EXISTS (SELECT 1 FROM "rapt_draft_user" "dru" WHERE "dru"."DraftUUID" = "dra"."DraftUUID" AND "dru"."UserID" = ${user}))))`;
    }
    /** The join of a navigation, target `inner` to source `outer`; SiblingEntity (D81): the opposite IsActiveEntity. */
    joinConditions(navigation, inner, outer) {
        const conditions = navigation.on.map((p) => sql `${sql.ref(`${inner}.${p.target}`)} = ${sql.ref(`${outer}.${p.source}`)}`);
        if (navigation.sibling === true) {
            conditions.push(sql `${sql.ref(`${inner}.IsActiveEntity`)} <> ${sql.ref(`${outer}.IsActiveEntity`)}`);
        }
        return conditions;
    }
    where(info, alias, options, extra) {
        const conditions = [...extra];
        const visible = this.draftVisibility(info, alias);
        if (visible !== undefined) {
            conditions.push(visible);
        }
        const access = this.accessCondition(info, alias);
        if (access !== undefined) {
            conditions.push(access);
        }
        if (options.filter !== undefined) {
            conditions.push(this.condition(info, alias, options.filter));
        }
        if (options.search !== undefined && options.search.trim() !== "") {
            conditions.push(this.search(info, alias, options.search));
        }
        return conditions.length === 0 ? sql `` : sql `WHERE ${sql.join(conditions, sql ` AND `)}`;
    }
    orderBy(info, alias, orderby) {
        const items = (orderby ?? []).map((o) => {
            const column = this.column(info, alias, o.path);
            return o.descending ? sql `${column.sql} DESC NULLS LAST` : sql `${column.sql} ASC NULLS FIRST`;
        });
        // the keys make the order total, so that paging is stable
        for (const key of info.type.keys) {
            items.push(sql `${sql.ref(`${alias}.${key}`)} ASC`);
        }
        return sql `ORDER BY ${sql.join(items)}`;
    }
    /** Properties to read: the selected ones, the keys, the ETag and the fields joins need. */
    selectedProperties(info, options, needed = []) {
        const all = [...info.properties.keys()];
        let selected;
        if (options.select === undefined || options.select.some((p) => p[0] === "*")) {
            selected = all;
        }
        else {
            selected = [];
            for (const path of options.select) {
                const name = path[0];
                if (name.startsWith("__") || name === STATE_MESSAGES || (info.type.recursiveHierarchy !== undefined && HIERARCHY_PROPERTIES.some((p) => p.name === name))) {
                    continue; // instance feature control (also its members: __OperationControl/accept) and state messages (D81), computed by the RAP runtime
                }
                if (path.length > 1 || name.includes(".")) {
                    if (name.includes(".")) {
                        continue; // operations in $select (advertised actions) carry no data
                    }
                    throw notImplemented(`$select of the path ${path.join("/")}`);
                }
                if (!info.properties.has(name)) {
                    if (info.navigations.has(name)) {
                        continue;
                    }
                    throw badRequest(`$select: ${info.type.name} has no property ${name}`, name);
                }
                selected.push(name);
            }
        }
        const result = new Set([...info.type.keys, ...selected, ...needed]);
        if (info.type.etag !== undefined) {
            result.add(info.type.etag);
        }
        return all.filter((p) => result.has(p));
    }
    rowFrom(info, raw, properties) {
        const row = {};
        for (const name of properties) {
            const { field } = this.service.property(info, name);
            row[name] = fromSql(field.type, raw[name]);
        }
        const etag = this.dependentEtag(info, "t0");
        if (etag !== undefined) {
            row[DEPENDENT_ETAG] = fromSql(etag.type, raw[DEPENDENT_ETAG]);
        }
        return row;
    }
    /**
     * The ETag of an `etag dependent` entity (D32): the ETag field of the master instance, read by
     * scalar sub-queries along the to-one navigations of the path.
     */
    dependentEtag(info, alias) {
        const path = info.type.etagPath;
        if (path === undefined) {
            return undefined;
        }
        const hops = [];
        let current = info;
        let outer = alias;
        path.navigations.forEach((name, i) => {
            const { navigation, target } = this.service.navigationTarget(current, name);
            const inner = `${alias}_etag${i}`;
            hops.push({ on: navigation.on, view: target.view, inner, outer });
            current = target;
            outer = inner;
        });
        const { property, field } = this.service.property(current, path.property);
        let expression = sql.ref(`${outer}.${property.name}`);
        for (const hop of [...hops].reverse()) {
            const conditions = hop.on.map((p) => sql `${sql.ref(`${hop.inner}.${p.target}`)} = ${sql.ref(`${hop.outer}.${p.source}`)}`);
            expression = sql `(SELECT ${expression} FROM ${sql.table(hop.view)} AS ${sql.id(hop.inner)} WHERE ${sql.join(conditions, sql ` AND `)} LIMIT 1)`;
        }
        return { sql: expression, type: field.type };
    }
    /** The columns of a query: the properties, and the ETag of an `etag dependent` entity. */
    /** A property of a row: its column, or (D87) a boolean computed for the user of the request. */
    propertySql(info, alias, name) {
        const column = info.properties.get(name)?.field.currentUserIn;
        if (column !== undefined) {
            return sql `(${sql.ref(`${alias}.${column}`)} = ${currentReader()?.abapName ?? ""})`;
        }
        return sql.ref(`${alias}.${name}`);
    }
    columns(info, alias, properties) {
        const columns = properties.map((p) => (info.properties.get(p)?.field.currentUserIn === undefined ? sql.ref(`${alias}.${p}`) : sql `${this.propertySql(info, alias, p)} AS ${sql.id(p)}`));
        const etag = this.dependentEtag(info, alias);
        if (etag !== undefined) {
            columns.push(sql `${etag.sql} AS ${sql.id(DEPENDENT_ETAG)}`);
        }
        return sql.join(columns);
    }
    /** Conditions selecting one instance on the alias t0. */
    keyConditions(info, key) {
        return this.keyCondition(info, "t0", key);
    }
    keyCondition(info, alias, key) {
        if (info.entity.kind === "custom") {
            return [this.customScope(this.equalities(info, info.type.keys, info.type.keys.map((k) => key[k] ?? null)))];
        }
        return info.type.keys.map((k) => {
            const { field } = this.service.property(info, k);
            return sql `${sql.ref(`${alias}.${k}`)} = ${toSql(field.type, key[k] ?? null)}`;
        });
    }
    /** Reads a collection of an entity set, optionally restricted to the targets of a navigation. */
    async readCollection(info, options, scope = [], withCount = options.count === true) {
        if (info.entity.kind === "custom") {
            return this.customCollection(info, options, scope, withCount);
        }
        const alias = "t0";
        const needed = this.neededForExpand(info, options.expand);
        const properties = this.selectedProperties(info, options, needed);
        const columns = this.columns(info, alias, properties);
        const where = this.where(info, alias, options, scope);
        const limit = Math.min(options.top ?? MAX_PAGE_SIZE, MAX_PAGE_SIZE);
        const query = sql `SELECT ${columns} FROM ${sql.table(info.view)} AS ${sql.id(alias)} ${where} ${this.orderBy(info, alias, options.orderby)} LIMIT ${limit} OFFSET ${options.skip ?? 0}`;
        const { rows } = await this.run((db) => query.execute(db));
        const result = { rows: rows.map((r) => this.rowFrom(info, r, properties)) };
        if (withCount) {
            result.count = await this.count(info, options, scope);
        }
        await this.expand(info, result.rows, options.expand);
        return result;
    }
    /**
     * `$apply` (D52): the groups of the dimensions with their aggregates, after the filters of
     * `$apply` and `$filter` (on the instances), with the access controls; `$orderby` on the
     * dimensions and the aliases, `$top`, `$skip`, `$count` (number of groups).
     */
    async readAggregated(info, options, scope = []) {
        if (info.entity.kind === "custom") {
            throw notImplemented("$apply on a custom entity");
        }
        const steps = options.apply ?? [];
        const alias = "t0";
        const filters = steps.filter((s) => s.kind === "filter").map((s) => this.condition(info, alias, s.filter));
        const grouping = steps.find((s) => s.kind === "groupby" || s.kind === "aggregate");
        const dimensions = grouping?.kind === "groupby" ? grouping.properties : [];
        const items = grouping === undefined ? [] : grouping.aggregate;
        for (const d of dimensions) {
            if (!info.properties.has(d)) {
                throw badRequest(`$apply: ${info.type.name} has no property ${d}`, d);
            }
        }
        const aliases = items.map((i) => i.alias);
        if (new Set([...dimensions, ...aliases]).size !== dimensions.length + aliases.length) {
            throw badRequest("$apply: an alias repeats a property or another alias");
        }
        const aggregate = (item) => {
            if (item.method === "count") {
                return sql `count(*)`;
            }
            const name = item.property ?? "";
            if (!info.properties.has(name)) {
                throw badRequest(`$apply: ${info.type.name} has no property ${name}`, name);
            }
            const column = sql.ref(`${alias}.${name}`);
            switch (item.method) {
                case "sum":
                    return sql `coalesce(sum(${column}), 0)`;
                case "average":
                    return sql `avg(${column})`;
                case "countdistinct":
                    return sql `count(DISTINCT ${column})`;
                default:
                    return sql `${sql.raw(item.method)}(${column})`;
            }
        };
        const columns = [...dimensions.map((d) => sql.ref(`${alias}.${d}`)), ...items.map((i) => sql `${aggregate(i)} AS ${sql.id(i.alias)}`)];
        if (columns.length === 0) {
            throw badRequest("$apply: groupby or aggregate is needed");
        }
        const where = this.where(info, alias, options, [...scope, ...filters]);
        const groupBy = dimensions.length === 0 ? sql `` : sql `GROUP BY ${sql.join(dimensions.map((d) => sql.ref(`${alias}.${d}`)))}`;
        const order = (options.orderby ?? []).map((o) => {
            const name = o.path.join("/");
            if (!dimensions.includes(name) && !aliases.includes(name)) {
                throw badRequest(`$orderby: ${name} is not a property or an alias of $apply`);
            }
            return sql `${sql.id(name)} ${sql.raw(o.descending ? "DESC NULLS LAST" : "ASC NULLS FIRST")}`;
        });
        for (const d of dimensions) {
            order.push(sql `${sql.id(d)} ASC`);
        }
        const orderBy = order.length === 0 ? sql `` : sql `ORDER BY ${sql.join(order)}`;
        const inner = sql `SELECT ${sql.join(columns)} FROM ${sql.table(info.view)} AS ${sql.id(alias)} ${where} ${groupBy}`;
        const limit = Math.min(options.top ?? MAX_PAGE_SIZE, MAX_PAGE_SIZE);
        const { rows } = await this.run((db) => sql `SELECT * FROM (${inner}) AS "g" ${orderBy} LIMIT ${limit} OFFSET ${options.skip ?? 0}`.execute(db));
        const result = {
            rows: rows.map((raw) => {
                const row = {};
                for (const d of dimensions) {
                    row[d] = fromSql(this.service.property(info, d).field.type, raw[d]);
                }
                for (const a of aliases) {
                    const value = raw[a];
                    row[a] = value === null || value === undefined ? 0 : Number(value);
                }
                return row;
            }),
            properties: dimensions,
            aliases,
        };
        if (options.count === true) {
            const counted = await this.run((db) => sql `SELECT count(*) AS n FROM (${inner}) AS "g"`.execute(db));
            result.count = Number(counted.rows[0]?.n ?? 0);
        }
        return result;
    }
    /**
     * D108: a request on the recursive hierarchy of the entity set: the transformations of `$apply`
     * (ancestors, descendants, orderby, TopLevels, as OpenUI5 sends them) computed on the nodes of the
     * CDS hierarchy that the user may read, then `$skip`, `$top`, `$count` on the result in preorder;
     * each row with its hierarchy properties.
     */
    async readHierarchy(info, options, scope = []) {
        const recursive = info.type.recursiveHierarchy;
        if (recursive === undefined) {
            throw badRequest(`$apply: ${info.set.name} has no recursive hierarchy`);
        }
        const steps = options.apply ?? [];
        for (const step of steps) {
            if ((step.kind === "ancestors" || step.kind === "descendants" || step.kind === "topLevels") && (step.qualifier !== recursive.qualifier || step.property !== recursive.nodeProperty)) {
                throw badRequest(`$apply: ${step.kind === "topLevels" ? "TopLevels" : step.kind}: the recursive hierarchy of ${info.set.name} is ${recursive.qualifier} on ${recursive.nodeProperty}`);
            }
        }
        const alias = "t0";
        const node = sql `(${sql.ref(`${alias}.${recursive.nodeProperty}`)})::text`;
        // the properties of orderby, to sort the siblings
        const ordering = steps.flatMap((s) => (s.kind === "orderby" ? s.orderby : []));
        for (const o of ordering) {
            if (o.path.length !== 1 || !info.properties.has(o.path[0] ?? ""))
                throw badRequest(`$apply: orderby: ${info.type.name} has no property ${o.path.join("/")}`);
        }
        const sortNames = [...new Set(ordering.map((o) => o.path[0]))];
        const visibleRows = await this.run((db) => sql `SELECT ${node} AS "$node"${sortNames.length === 0 ? sql `` : sql `, ${sql.join(sortNames.map((n) => sql `${sql.ref(`${alias}.${n}`)} AS ${sql.id(n)}`))}`} FROM ${sql.table(info.view)} AS ${sql.id(alias)} ${this.where(info, alias, options, scope)}`.execute(db));
        const values = new Map(visibleRows.rows.map((r) => [String(r["$node"]), r]));
        const hierarchyRows = await this.run((db) => sql `SELECT "$node" AS node, "$path" AS path FROM ${sql.table(recursive.view)} ORDER BY "$path"`.execute(db));
        let forest = buildForest(hierarchyRows.rows, (n) => values.has(n));
        // the nodes matching the input of ancestors and descendants
        const matching = async (input) => {
            const conditions = input.map((s) => {
                if (s.kind === "filter")
                    return this.condition(info, alias, s.filter);
                if (s.kind === "search")
                    return this.search(info, alias, s.search);
                throw notImplemented(`$apply: ${s.kind} in the input of ancestors or descendants`);
            });
            const result = await this.run((db) => sql `SELECT ${node} AS node FROM ${sql.table(info.view)} AS ${sql.id(alias)} ${this.where(info, alias, {}, [...scope, ...conditions])}`.execute(db));
            return new Set(result.rows.map((r) => String(r.node)));
        };
        let unlimited;
        let nodes;
        for (const step of steps) {
            if (nodes !== undefined && step.kind !== "filter") {
                throw notImplemented(`$apply: ${step.kind} after TopLevels`);
            }
            switch (step.kind) {
                case "ancestors": {
                    const matched = await matching(step.input);
                    forest = ancestors(forest, (o) => matched.has(o.node), step.distance, step.keepStart);
                    unlimited = undefined;
                    break;
                }
                case "descendants": {
                    const matched = await matching(step.input);
                    unlimited = descendants(forest, (o) => matched.has(o.node), undefined, step.keepStart);
                    forest = descendants(forest, (o) => matched.has(o.node), step.distance, step.keepStart);
                    break;
                }
                case "orderby": {
                    const compare = (a, b) => {
                        for (const o of step.orderby) {
                            const name = o.path[0];
                            const x = values.get(a.node)?.[name];
                            const y = values.get(b.node)?.[name];
                            const order = x === y ? 0 : x === null || x === undefined ? -1 : y === null || y === undefined ? 1 : x < y ? -1 : 1;
                            if (order !== 0)
                                return o.descending ? -order : order;
                        }
                        return 0;
                    };
                    forest = orderSiblings(forest, compare);
                    if (unlimited !== undefined)
                        unlimited = orderSiblings(unlimited, compare);
                    break;
                }
                case "topLevels":
                    nodes = topLevels(forest, { ...(step.levels === undefined ? {} : { levels: step.levels }), ...(step.expandLevels === undefined ? {} : { expandLevels: step.expandLevels }), ...(step.show === undefined ? {} : { show: step.show }) });
                    break;
                case "filter": {
                    // a filter after TopLevels keeps the matching nodes with the properties of the limited hierarchy
                    const matched = await matching([step]);
                    if (nodes !== undefined)
                        nodes = nodes.filter((n) => matched.has(n.occurrence.node));
                    else
                        throw notImplemented("$apply: filter before the transformations of a recursive hierarchy (use ancestors)");
                    break;
                }
                default:
                    throw notImplemented(`$apply: ${step.kind} with a recursive hierarchy`);
            }
        }
        nodes ??= allLevels(forest, unlimited ?? forest);
        const page = nodes.slice(options.skip ?? 0, (options.skip ?? 0) + Math.min(options.top ?? MAX_PAGE_SIZE, MAX_PAGE_SIZE));
        const result = { rows: [] };
        if (options.count === true)
            result.count = nodes.length;
        if (page.length === 0)
            return result;
        const keys = [...new Set(page.map((n) => n.occurrence.node))];
        const { apply: _apply, skip: _skip, top: _top, count: _count, orderby: _orderby, filter: _filter, search: _search, ...rest } = options;
        const read = await this.readCollection(info, { ...rest, top: keys.length, skip: 0 }, [...scope, sql `${node} IN (${sql.join(keys.map((k) => sql `${k}`))})`], false);
        const byNode = new Map();
        for (const row of read.rows) {
            const value = row[recursive.nodeProperty];
            byNode.set(String(value), row);
        }
        // the node read by its text in SQL and as a canonical value in the row: compare both forms
        const rowOf = (key) => byNode.get(key) ?? [...byNode.entries()].find(([k]) => k.toLowerCase() === key.toLowerCase())?.[1];
        for (const n of page) {
            const row = rowOf(n.occurrence.node);
            if (row === undefined)
                continue;
            result.rows.push({ ...row, LimitedDescendantCount: n.LimitedDescendantCount, DistanceFromRoot: n.DistanceFromRoot, DrillState: n.DrillState, LimitedRank: n.LimitedRank });
        }
        return result;
    }
    async count(info, options, scope = []) {
        if (info.entity.kind === "custom") {
            const scoped = this.scopeConditions(scope);
            const filter = options.filter === undefined ? undefined : this.customQueries().condition(info, options.filter);
            const result = await this.customQueries().select(info, { ...(filter === undefined ? {} : { filter }), scope: scoped, ...(options.search === undefined ? {} : { search: options.search }), count: true, data: false, properties: [] });
            return result.total ?? 0;
        }
        const alias = "t0";
        const where = this.where(info, alias, { ...(options.filter === undefined ? {} : { filter: options.filter }), ...(options.search === undefined ? {} : { search: options.search }) }, scope);
        const { rows } = await this.run((db) => sql `SELECT count(*) AS n FROM ${sql.table(info.view)} AS ${sql.id(alias)} ${where}`.execute(db));
        return Number(rows[0]?.n ?? 0);
    }
    async readOne(info, key, options) {
        const result = await this.readCollection(info, { ...options, top: 1, skip: 0, count: false, orderby: [] }, this.keyCondition(info, "t0", key), false);
        return result.rows[0];
    }
    /** Scope of a navigation from a source instance: conditions on the target alias t0. */
    async navigationScope(source, key, navigation) {
        const { navigation: nav, target } = this.service.navigationTarget(source, navigation);
        const parent = await this.readOne(source, key, { select: [...nav.on.map((p) => [p.source]), ...(nav.sibling === true ? [["IsActiveEntity"]] : [])] });
        if (parent === undefined) {
            return undefined;
        }
        if (target.entity.kind === "custom") {
            return { target, scope: [this.customScope(this.equalities(target, nav.on.map((p) => p.target), nav.on.map((p) => parent[p.source])))], collection: nav.collection };
        }
        const scope = nav.on.map((p) => {
            const { field } = this.service.property(target, p.target);
            const value = parent[p.source];
            return value === null ? sql `${sql.ref(`t0.${p.target}`)} IS NULL` : sql `${sql.ref(`t0.${p.target}`)} = ${toSql(field.type, value)}`;
        });
        if (nav.sibling === true) {
            scope.push(sql `${sql.ref("t0.IsActiveEntity")} = ${parent["IsActiveEntity"] !== true}`);
        }
        return { target, scope, collection: nav.collection };
    }
    neededForExpand(info, expand) {
        const needed = [];
        for (const item of expand ?? []) {
            if (item.path[0] === "*") {
                for (const nav of info.navigations.values()) {
                    needed.push(...nav.on.map((p) => p.source), ...(nav.sibling === true ? ["IsActiveEntity"] : []));
                }
                continue;
            }
            const nav = info.navigations.get(item.path[0] ?? "");
            if (nav !== undefined) {
                needed.push(...nav.on.map((p) => p.source), ...(nav.sibling === true ? ["IsActiveEntity"] : []));
            }
        }
        return needed;
    }
    /**
     * $expand: one query per navigation and per level for all the rows of the page, nested to
     * MAX_EXPAND_DEPTH levels (D82).
     */
    async expand(info, rows, expand, depth = 1) {
        if (expand === undefined || rows.length === 0) {
            return;
        }
        if (depth > MAX_EXPAND_DEPTH) {
            throw badRequest(`$expand is nested deeper than ${MAX_EXPAND_DEPTH} levels`);
        }
        const items = expand.flatMap((item) => (item.path[0] === "*" ? [...info.navigations.keys()].map((n) => ({ path: [n], options: {} })) : [item]));
        for (const item of items) {
            if (item.path.length !== 1) {
                throw notImplemented(`$expand of the path ${item.path.join("/")}`);
            }
            const { navigation, target } = this.service.navigationTarget(info, item.path[0]);
            const nested = item.options.expand;
            const alias = "t0";
            const targetFields = navigation.on.map((p) => p.target);
            const needed = [...targetFields, ...(navigation.sibling === true ? ["IsActiveEntity"] : []), ...this.neededForExpand(target, nested)];
            const properties = this.selectedProperties(target, item.options, needed);
            // the navigations expanded on the target, kept when the rows are stripped
            const kept = (nested ?? []).flatMap((n) => (n.path[0] === "*" ? [...target.navigations.keys()] : [n.path[0]])).flatMap((n) => [n, `${n}@odata.count`]);
            if (target.entity.kind === "custom") {
                if (nested !== undefined) {
                    throw notImplemented("Nested $expand of a custom entity");
                }
                await this.customExpand(rows, target, navigation, item, properties, needed);
                continue;
            }
            const tuples = rows.map((r) => navigation.on.map((p) => r[p.source]));
            const distinct = [...new Map(tuples.map((t) => [JSON.stringify(t), t])).values()].filter((t) => t.every((v) => v !== null));
            const attach = (matches) => {
                for (const row of rows) {
                    const mine = matches.filter((m) => navigation.on.every((p) => m[p.target] === row[p.source]) && (navigation.sibling !== true || m["IsActiveEntity"] !== row["IsActiveEntity"]));
                    row[navigation.name] = navigation.collection ? mine.map((m) => strip(m, properties, needed, kept)) : mine[0] === undefined ? null : strip(mine[0], properties, needed, kept);
                }
            };
            if (distinct.length === 0) {
                attach([]);
                continue;
            }
            const inCondition = sql `(${sql.join(targetFields.map((f) => sql.ref(`${alias}.${f}`)))}) IN (${sql.join(distinct.map((t) => sql `(${sql.join(t.map((v, i) => sql `${toSql(this.service.property(target, targetFields[i]).field.type, v)}`))})`))})`;
            const where = this.where(target, alias, item.options, [inCondition]);
            const columns = this.columns(target, alias, properties);
            let query;
            if (navigation.collection && (item.options.top !== undefined || item.options.skip !== undefined)) {
                const partition = sql.join(targetFields.map((f) => sql.ref(`${alias}.${f}`)));
                const from = item.options.skip ?? 0;
                const to = item.options.top === undefined ? null : from + item.options.top;
                query = sql `SELECT * FROM (SELECT ${columns}, row_number() OVER (PARTITION BY ${partition} ${this.orderBy(target, alias, item.options.orderby)}) AS "__rn" FROM ${sql.table(target.view)} AS ${sql.id(alias)} ${where}) AS "x" WHERE "__rn" > ${from} ${to === null ? sql `` : sql `AND "__rn" <= ${to}`} ORDER BY "__rn"`;
            }
            else {
                query = sql `SELECT ${columns} FROM ${sql.table(target.view)} AS ${sql.id(alias)} ${where} ${this.orderBy(target, alias, item.options.orderby)}`;
            }
            const { rows: raw } = await this.run((db) => query.execute(db));
            const matches = raw.map((r) => this.rowFrom(target, r, properties));
            await this.expand(target, matches, nested, depth + 1);
            attach(matches);
            if (navigation.collection && item.options.count === true) {
                const countWhere = this.where(target, alias, { ...(item.options.filter === undefined ? {} : { filter: item.options.filter }) }, [inCondition]);
                const grouped = await this.run((db) => sql `SELECT ${sql.join(targetFields.map((f) => sql.ref(`${alias}.${f}`)))}, count(*) AS "__n" FROM ${sql.table(target.view)} AS ${sql.id(alias)} ${countWhere} GROUP BY ${sql.join(targetFields.map((f) => sql.ref(`${alias}.${f}`)))}`.execute(db));
                const counts = grouped.rows.map((g) => ({ key: targetFields.map((f) => fromSql(this.service.property(target, f).field.type, g[f])), n: Number(g["__n"]) }));
                for (const row of rows) {
                    const found = counts.find((c) => navigation.on.every((p, i) => c.key[i] === row[p.source]));
                    row[`${navigation.name}@odata.count`] = found?.n ?? 0;
                }
            }
        }
    }
}
/** Removes the fields read only to join, unless selected; keeps the nested expansions. */
function strip(row, properties, needed, kept = []) {
    void needed;
    const copy = {};
    for (const p of properties) {
        copy[p] = row[p];
    }
    for (const k of kept) {
        if (row[k] !== undefined) {
            copy[k] = row[k];
        }
    }
    if (row[DEPENDENT_ETAG] !== undefined) {
        copy[DEPENDENT_ETAG] = row[DEPENDENT_ETAG];
    }
    return copy;
}
//# sourceMappingURL=read.js.map