/**
 * Start-up of a generated application (`node server.mjs`), configured by the environment:
 *
 * - `PORT` (8080), `HOST` (0.0.0.0), `PUBLIC_URL` (http://localhost:<PORT>/), `LOG_LEVEL` (info);
 * - `DATABASE_URL` (PostgreSQL), or `PGLITE_DIR` for an embedded PGlite database (development);
 *   `SCHEMA=skip` to leave the database schema alone (default: applied at start-up, idempotent);
 *   `SEED=auto` to load db/seed.json and db/seed.sql when the tables are empty (D42);
 * - `AUTH_MODE` = `none` (development user `DEV_USER`, its roles `DEV_ROLES` — default: all —
 *   and claims `DEV_ATTRIBUTES`) or `oidc`: `OIDC_ISSUER`, `OIDC_DISCOVERY_URL`, `OIDC_AUDIENCE`,
 *   `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `OIDC_REQUIRED_ROLE`, `OIDC_ROLES_CLAIM`,
 *   `OIDC_USER_CLAIM`, `OIDC_MCP_SCOPES` (scopes in the OAuth metadata of /mcp, D113), `SESSION_SECRET`;
 * - `AUTHORIZATIONS_FILE`: roles replacing those of rapt/authorizations.json (D34);
 * - `DEV_OAUTH=on` (development mode only): the development OAuth 2.0 server under /oauth,
 *   clients `DEV_OAUTH_CLIENTS` (JSON, default rapt-client / rapt-secret and rapt-pkce) (D60).
 */
import type { FastifyInstance } from "fastify";
import { type Database } from "./db/database.js";
export interface StartOptions {
    /** The generated application folder (model/, db/, odata/, abap/, ui/). */
    dir: string;
    /** Environment (default: process.env). */
    env?: Record<string, string | undefined>;
    /** A database to use instead of the environment's (tests). */
    db?: Database;
    /** Listen (default true); false gives the application without opening a port. */
    listen?: boolean;
}
export interface RunningServer {
    app: FastifyInstance;
    /** The URL the server listens on. */
    url: string;
    close(): Promise<void>;
}
export declare function start(options: StartOptions): Promise<RunningServer>;
