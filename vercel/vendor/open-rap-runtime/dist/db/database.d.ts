/**
 * Database access: Kysely over node-postgres, or over PGlite (tests, local development).
 * Dates, time stamps, numerics and INT8 are read as strings so that no precision is lost
 * (decision D16); the session time zone is UTC.
 */
import { Kysely, type Dialect } from "kysely";
export type Database = Kysely<Record<string, Record<string, unknown>>>;
/** PGlite parsers keeping the PostgreSQL text form (pass as `parsers` to `new PGlite`). */
export declare const PGLITE_PARSERS: Record<number, (value: string) => unknown>;
export declare function createPostgresDatabase(connectionString: string, options?: {
    max?: number;
    ca?: string;
}): Database;
export declare function createDatabase(dialect: Dialect): Database;
/**
 * Runs `fn` in a savepoint of the transaction `db`: when it fails (a lock that is not available,
 * a SELECT of the ABAP code), PostgreSQL would otherwise refuse every further statement of the
 * transaction. Rolled back to the savepoint, the transaction goes on.
 */
export declare function withSavepoint<T, DB>(db: Kysely<DB>, fn: () => Promise<T>): Promise<T>;
/**
 * The statements of an SQL script: split at the semicolons outside literals, quoted identifiers,
 * dollar-quoted bodies (PL/pgSQL functions) and comments.
 */
export declare function splitStatements(script: string): string[];
/**
 * Applies the generated schema (idempotent) in one transaction, one statement at a time: the
 * extended protocol of PGlite (and of prepared statements) takes one command per query.
 */
export declare function applySchema(db: Database, schema: string): Promise<void>;
