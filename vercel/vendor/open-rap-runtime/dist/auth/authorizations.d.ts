/**
 * The authorizations of the users (decision D34): the roles of the identity provider (claims of
 * the token) give authorizations, instances of authorization objects with field values, defined
 * in rapt/authorizations.json — the counterpart of the business roles of the ABAP environment.
 * AUTHORITY-CHECK and the access controls (pfcg_auth) read them.
 */
import { type AuthorizationsModel, type AuthorizationValue, type RoleModel } from "@open-rap/model";
import type { User } from "./user.js";
/** One authorization of a user: field → accepted values (the claims of the token expanded). */
export type UserAuthorization = Record<string, AuthorizationValue[]>;
/** A value of an authorization field against an accepted value of a role (PFCG semantics). */
export declare function valueMatches(value: string, accepted: AuthorizationValue): boolean;
/** The roles of rapt/authorizations.json (`roles`: role name → authorizations) as a model. */
export declare function rolesFromJson(json: unknown): RoleModel[];
export declare class Authorizations {
    private readonly roles;
    constructor(model: AuthorizationsModel | undefined);
    /** Whether roles are defined (else AUTHORITY-CHECK fails for every user: no authorization). */
    get defined(): boolean;
    /** The claims of the token that values of the roles read (`{claim:agency}`). */
    claims(): string[];
    /**
     * The development user without DEV_ROLES (`*`) has every authorization, like SAP_ALL in a
     * development system: every role, and AUTHORITY-CHECK passes for every object.
     */
    isUnrestricted(user: User): boolean;
    /** The roles of a user: those of its token; all of them for the unrestricted development user. */
    rolesOf(user: User): RoleModel[];
    /** The authorizations of a user for an authorization object, the claims of its token expanded. */
    of(user: User, object: string): UserAuthorization[];
    /**
     * AUTHORITY-CHECK: 0 when one authorization of the object accepts every checked field (a field
     * given with DUMMY is not checked), 4 when none does, 12 without authorization for the object.
     */
    check(user: User, object: string, fields: Array<{
        id: string;
        value?: string;
    }>): 0 | 4 | 12;
}
