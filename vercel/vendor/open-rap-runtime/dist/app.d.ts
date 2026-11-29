/** The Fastify application of a generated service. */
import { type FastifyInstance, type FastifyServerOptions } from "fastify";
import type { McpToolsModel, Model } from "@open-rap/model";
import { Authenticator, type AuthOptions } from "./auth/auth.js";
import { type DevOAuthClient } from "./auth/dev-oauth.js";
import type { User } from "./auth/user.js";
import type { Database } from "./db/database.js";
import { Authorizations } from "./auth/authorizations.js";
import { CsrfTokens } from "./odata/csrf.js";
import { ODataHandler, type WriteHandler } from "./odata/handler.js";
import { ReadEngine } from "./odata/read.js";
import { ServiceRuntime } from "./odata/service.js";
import type { RapRuntime } from "./rap/runtime.js";
import { type UiOptions } from "./ui/plugin.js";
export interface AppOptions {
    model: Model;
    /** The generated $metadata document. */
    metadata: string;
    db: Database;
    auth?: AuthOptions;
    /** Secret of the CSRF tokens (default: random per process). */
    csrfSecret?: string;
    logger?: FastifyServerOptions["logger"];
    /** Factory of the write handler, given the service and the reads (default: the managed RAP runtime of `rap`). */
    writes?: (service: ServiceRuntime, read: ReadEngine, db: Database) => WriteHandler;
    /** The managed RAP runtime (transpiled behavior pools): writes, actions and feature control. */
    rap?: RapRuntime;
    /** The authorizations of the users (D34); default: those of the RAP runtime, or of the model. */
    authorizations?: Authorizations;
    /** The generated UI (`ui/` folder) and the OpenUI5 resources. */
    ui?: UiOptions;
    /** The MCP tools of the service (D47), served at /mcp. */
    mcp?: McpToolsModel;
    /**
     * Development mode only: the development OAuth 2.0 authorization server under /oauth (D60), its
     * tokens accepted as bearer tokens; `true` for the default clients.
     */
    devOAuth?: boolean | DevOAuthClient[];
    /** Extra plugins (UI, login routes), registered after the service. */
    extend?: (app: FastifyInstance, services: AppServices) => Promise<void> | void;
}
export interface AppServices {
    service: ServiceRuntime;
    handler: ODataHandler;
    authenticator: Authenticator;
    csrf: CsrfTokens;
}
declare module "fastify" {
    interface FastifyRequest {
        user?: User;
    }
}
export declare function createApp(options: AppOptions): Promise<FastifyInstance>;
