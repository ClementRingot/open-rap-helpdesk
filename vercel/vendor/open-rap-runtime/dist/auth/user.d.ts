/** The authenticated user of a request. */
export interface User {
    /** Identifier from the identity provider (or the development user). */
    id: string;
    /**
     * User name in ABAP form, at most 12 characters (sy-uname, CreatedBy…): unique per identifier
     * once the service has resolved it (auth/abap-users.ts, D114).
     */
    abapName: string;
    name?: string;
    email?: string;
    roles: string[];
    /** Claims of the token the authorizations read (`{claim:agency}` in a role): claim → values. */
    attributes?: Record<string, string[]>;
    authenticatedBy: "development" | "bearer" | "session";
    /** Browser sessions: the session identifier (the CSRF token is bound to it). */
    session?: string;
}
/** The preliminary ABAP name of an identifier, before the service gives it its unique name (D114). */
export declare function abapUserName(id: string): string;
/** The initials of a user for an avatar: first and last words of the name, or its first two letters. */
export declare function initials(name: string): string;
/**
 * The user of the development mode (AUTH_MODE=none). Without given roles (`*`) it has every
 * authorization, as a developer has SAP_ALL in a development system.
 */
export declare function developmentUser(id?: string, roles?: string[], attributes?: Record<string, string[]>): User;
