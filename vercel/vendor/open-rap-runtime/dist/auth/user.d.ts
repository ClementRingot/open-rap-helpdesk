/** The authenticated user of a request. */
export interface User {
    /** Identifier from the identity provider (or the development user). */
    id: string;
    /** User name in ABAP form: upper case, at most 12 characters (sy-uname, CreatedBy…). */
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
export declare function abapUserName(id: string): string;
/**
 * The user of the development mode (AUTH_MODE=none). Without given roles (`*`) it has every
 * authorization, as a developer has SAP_ALL in a development system.
 */
export declare function developmentUser(id?: string, roles?: string[], attributes?: Record<string, string[]>): User;
