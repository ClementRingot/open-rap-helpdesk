/**
 * Authentication (PLAN.md §6.8): development mode (fixed user) or generic OIDC. In OIDC mode an
 * API client sends a bearer JWT, verified against the JWKS of the issuer; browser sessions
 * (authorization code + PKCE) are added on top of the same verification (milestone M6).
 */
import { createRemoteJWKSet, jwtVerify } from "jose";
import { abapUserName, developmentUser } from "./user.js";
export class AuthenticationError extends Error {
    status;
    constructor(message, status = 401) {
        super(message);
        this.status = status;
    }
}
export class Authenticator {
    options;
    jwks;
    /** Development mode: the tokens of the development authorization server (D60). */
    devOAuth;
    constructor(options) {
        this.options = options;
        if (options.mode === "oidc" && options.jwks !== undefined) {
            this.jwks = options.jwks;
        }
    }
    async keySet(options) {
        if (this.jwks === undefined) {
            const base = options.discoveryUrl ?? options.issuer;
            const discovery = await fetch(base.includes(".well-known") ? base : new URL(".well-known/openid-configuration", base.endsWith("/") ? base : `${base}/`));
            if (!discovery.ok) {
                throw new AuthenticationError(`OIDC discovery failed (${discovery.status})`, 503);
            }
            const document = (await discovery.json());
            if (document.jwks_uri === undefined) {
                throw new AuthenticationError("OIDC discovery document without jwks_uri", 503);
            }
            this.jwks = createRemoteJWKSet(new URL(document.jwks_uri));
        }
        return this.jwks;
    }
    userFromClaims(payload, authenticatedBy) {
        const options = this.options;
        const claim = options.userClaim ?? "preferred_username";
        // a token of the client credentials flow names the client (technical user, D60)
        const id = String(payload[claim] ?? payload["client_id"] ?? payload.sub ?? "");
        if (id === "") {
            throw new AuthenticationError(`the token has no ${claim} or sub claim`);
        }
        const roles = rolesOf(payload, options.rolesClaim);
        if (options.requiredRole !== undefined && !roles.includes(options.requiredRole)) {
            throw new AuthenticationError(`the role ${options.requiredRole} is required`, 403);
        }
        const user = { id, abapName: abapUserName(id), roles, authenticatedBy };
        if (typeof payload["name"] === "string")
            user.name = payload["name"];
        if (typeof payload["email"] === "string")
            user.email = payload["email"];
        const attributes = attributesOf(payload, options.attributeClaims ?? []);
        if (Object.keys(attributes).length > 0) {
            user.attributes = attributes;
        }
        return user;
    }
    /** Verifies an access token and returns its user. */
    async verifyToken(token) {
        const options = this.options;
        if (options.mode !== "oidc") {
            throw new AuthenticationError("bearer tokens need the OIDC mode");
        }
        const verifyOptions = { issuer: options.issuer };
        if (options.audience !== undefined) {
            verifyOptions.audience = options.audience;
        }
        let payload;
        try {
            ({ payload } = await jwtVerify(token, await this.keySet(options), verifyOptions));
        }
        catch (error) {
            if (error instanceof AuthenticationError) {
                throw error;
            }
            throw new AuthenticationError(`invalid token: ${error.message}`);
        }
        return this.userFromClaims(payload, "bearer");
    }
    /** The user of a request from its Authorization header; undefined when there is none. */
    async fromAuthorization(header) {
        if (this.options.mode === "none") {
            const bearer = header === undefined ? null : /^Bearer\s+(.+)$/i.exec(header);
            if (bearer !== null && this.devOAuth !== undefined) {
                // a token of the development authorization server (D60)
                let payload;
                try {
                    payload = await this.devOAuth.verify(bearer[1].trim());
                }
                catch (error) {
                    throw new AuthenticationError(`invalid token: ${error.message}`);
                }
                const id = String(payload["preferred_username"] ?? payload["client_id"] ?? payload.sub ?? "DEVELOPER");
                const roles = Array.isArray(payload["roles"]) ? payload["roles"].map(String) : ["*"];
                // a development user: with the roles of the token (`*`: every authorization, like DEV_ROLES)
                return developmentUser(id, roles, this.options.attributes);
            }
            return developmentUser(this.options.user, this.options.roles, this.options.attributes);
        }
        if (header === undefined) {
            return undefined;
        }
        const match = /^Bearer\s+(.+)$/i.exec(header);
        if (match === null) {
            throw new AuthenticationError("unsupported authorization scheme (Bearer expected)");
        }
        return this.verifyToken(match[1].trim());
    }
}
/** The claims the authorizations read, as lists of strings (a claim path may have dots). */
function attributesOf(payload, claims) {
    const attributes = {};
    for (const claim of claims) {
        const value = claim.split(".").reduce((o, k) => (o !== null && typeof o === "object" ? o[k] : undefined), payload);
        if (value === undefined || value === null) {
            continue;
        }
        attributes[claim] = (Array.isArray(value) ? value : [value]).map(String);
    }
    return attributes;
}
function rolesOf(payload, claim) {
    if (claim !== undefined) {
        const value = claim.split(".").reduce((o, k) => (o !== null && typeof o === "object" ? o[k] : undefined), payload);
        return Array.isArray(value) ? value.map(String) : typeof value === "string" ? value.split(/[\s,]+/) : [];
    }
    const realm = payload["realm_access"]?.roles;
    if (Array.isArray(realm)) {
        return realm.map(String);
    }
    const roles = payload["roles"];
    return Array.isArray(roles) ? roles.map(String) : [];
}
//# sourceMappingURL=auth.js.map