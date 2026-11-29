/**
 * Authentication (PLAN.md §6.8): development mode (fixed user) or generic OIDC. In OIDC mode an
 * API client sends a bearer JWT, verified against the JWKS of the issuer; browser sessions
 * (authorization code + PKCE) are added on top of the same verification (milestone M6).
 */
import { type JWTPayload, type JWTVerifyGetKey } from "jose";
import { type User } from "./user.js";
import type { DevOAuthServer } from "./dev-oauth.js";
export interface DevelopmentAuthOptions {
    mode: "none";
    user?: string;
    /** Roles of the development user (default: every role, `*`). */
    roles?: string[];
    /** Claims of the development user, for the values `{claim:x}` of the roles. */
    attributes?: Record<string, string[]>;
}
export interface OidcAuthOptions {
    mode: "oidc";
    /** Issuer URL; its discovery document gives the JWKS URI. */
    issuer: string;
    /** Expected `aud` of access tokens (optional). */
    audience?: string;
    /** Claim giving the user identifier (default preferred_username, then sub). */
    userClaim?: string;
    /** Claim holding the roles: a list, or Keycloak's realm_access.roles (default). */
    rolesClaim?: string;
    /** Role every user must have (optional). */
    requiredRole?: string;
    /** Claims kept with the user, for the values `{claim:x}` of the roles (D34). */
    attributeClaims?: string[];
    /** Key set, for tests or a fixed configuration (default: from the discovery document). */
    jwks?: JWTVerifyGetKey;
    /**
     * Where the discovery document is fetched, when it differs from the issuer (an internal URL of
     * the provider, the tokens naming its public URL).
     */
    discoveryUrl?: string;
    /**
     * Public URL of the application (`PUBLIC_URL`): the MCP server announces itself as the OAuth 2.0
     * protected resource `<publicUrl>mcp` (RFC 9728, D113).
     */
    publicUrl?: string;
    /** Scopes the MCP clients ask the identity provider for (`OIDC_MCP_SCOPES`, D113). */
    mcpScopes?: string[];
    /** Browser sessions: authorization code flow with PKCE (auth/session.ts). */
    session?: {
        clientId: string;
        clientSecret?: string;
        /** Public URL of the application, for the redirect URI. */
        baseUrl: string;
        /** Secret of the session cookie (32 characters or more). */
        secret: string;
        scopes?: string;
        /** Lifetime of a session in seconds (default 8 hours). */
        maxAge?: number;
    };
}
export type AuthOptions = DevelopmentAuthOptions | OidcAuthOptions;
export declare class AuthenticationError extends Error {
    readonly status: number;
    constructor(message: string, status?: number);
}
export declare class Authenticator {
    readonly options: AuthOptions;
    private jwks;
    /** Development mode: the tokens of the development authorization server (D60). */
    devOAuth: DevOAuthServer | undefined;
    constructor(options: AuthOptions);
    private keySet;
    userFromClaims(payload: JWTPayload, authenticatedBy: User["authenticatedBy"]): User;
    /** Verifies an access token and returns its user. */
    verifyToken(token: string): Promise<User>;
    /** The user of a request from its Authorization header; undefined when there is none. */
    fromAuthorization(header: string | undefined): Promise<User | undefined>;
}
