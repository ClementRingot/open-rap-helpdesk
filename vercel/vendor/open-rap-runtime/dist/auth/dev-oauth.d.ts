/**
 * A development OAuth 2.0 authorization server (D60), served under /oauth by `rapt dev` (and by
 * an application started with DEV_OAUTH=on in the development mode), to call the service as a
 * Web API with the flows of a real identity provider, without one:
 *
 * - client credentials: POST /oauth/token grant_type=client_credentials with the client id and
 *   secret (form or Basic): a token of the technical user of the client;
 * - authorization code with PKCE (S256): GET /oauth/authorize (a page to choose the user), then
 *   POST /oauth/token grant_type=authorization_code with the code_verifier;
 * - /oauth/.well-known/openid-configuration and /oauth/jwks for the clients that discover them.
 *
 * Tokens are RS256 JWTs signed with a key generated at start-up: they end with the process. In
 * production, the tokens come from the identity provider (AUTH_MODE=oidc).
 */
import type { FastifyInstance } from "fastify";
import { type JWTPayload } from "jose";
export interface DevOAuthClient {
    clientId: string;
    /** Confidential clients (client credentials); a public client (PKCE) has none. */
    clientSecret?: string;
    /** Roles of the technical user of a confidential client (default: every role, `*`). */
    roles?: string[];
}
/** The clients when none are configured (DEV_OAUTH_CLIENTS). */
export declare const DEFAULT_DEV_CLIENTS: DevOAuthClient[];
export declare class DevOAuthServer {
    private readonly clients;
    private readonly privateKey;
    private readonly jwk;
    private readonly codes;
    private constructor();
    static create(clients?: DevOAuthClient[]): Promise<DevOAuthServer>;
    /** Verifies a token of this server; its claims. */
    verify(token: string): Promise<JWTPayload>;
    private issuer;
    private token;
    register(app: FastifyInstance): void;
}
