/**
 * Browser sessions over OIDC (PLAN.md §6.8): authorization code flow with PKCE, the user kept in
 * a signed, HttpOnly cookie (no server-side store). API clients keep using bearer tokens.
 *
 * Routes: GET /auth/login?returnTo=…, GET /auth/callback, GET /auth/logout, GET /auth/me.
 * The discovery document may be fetched from an internal URL (`discoveryUrl`) while the tokens
 * name the public issuer: the usual setup of Keycloak in docker-compose.
 */
import type { FastifyInstance, FastifyRequest } from "fastify";
import { type Authenticator, type OidcAuthOptions } from "./auth.js";
import { type User } from "./user.js";
export declare const SESSION_COOKIE = "rapt_session";
/**
 * The value of a session cookie for a user, signed with the secret of the sessions: what the
 * login callback sets. For the tests, and the tools that open a session for a known user.
 */
export declare function signSession(user: User, secret: string, maxAge?: number): string;
export declare function parseCookies(header: string | undefined): Record<string, string>;
export declare class OidcSessions {
    private readonly authenticator;
    private readonly options;
    private readonly signer;
    private metadataPromise;
    private jwks;
    private readonly secure;
    private readonly maxAge;
    constructor(authenticator: Authenticator, options: OidcAuthOptions & {
        session: NonNullable<OidcAuthOptions["session"]>;
    });
    private metadata;
    private cookie;
    private redirectUri;
    /**
     * The user of a session cookie; undefined without a valid session. The session may have been
     * opened by another application sharing the secret (a launchpad, D37): the role required by
     * this one is checked at each request (AuthenticationError 403 without it).
     */
    user(request: FastifyRequest): User | undefined;
    /** `/auth/login?returnTo=…` for the current page. */
    loginUrl(returnTo: string): string;
    register(app: FastifyInstance): void;
    private login;
    private callback;
    private logout;
}
