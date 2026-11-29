/**
 * The access controls (DCL) on the reads of the service (decision D35): the conditions of the
 * roles of an entity, evaluated for the user of the request into an SQL condition on the view
 * of the entity. `aspect pfcg_auth` reads the authorizations of the user (D34) for the
 * authorization object, `aspect user` its ABAP user name. As in ABAP CDS, a row is granted when
 * one of the conditions of the roles of the entity is true; without role, every row is.
 */
import { type RawBuilder } from "kysely";
import type { AbapType, AccessControlModel } from "@open-rap/model";
import { type Authorizations } from "../auth/authorizations.js";
import type { User } from "../auth/user.js";
/** The user of the running read, if any. */
export declare function currentReader(): User | undefined;
/** The language of the running read (`en`, `de`…), for `$session.system_language` (D103). */
export declare function currentLanguage(): string | undefined;
/** D107: the settings of the parameters of the running read of a parameterized view. */
export declare function currentParameters(): Array<[string, string]>;
/** D107: runs `fn` with the parameters of a parameterized view. */
export declare function withParameters<T>(settings: Array<[string, string]>, fn: () => Promise<T>): Promise<T>;
/** Runs `fn` with the user whose access controls apply to the reads, and its language. */
export declare function withReader<T>(user: User, fn: () => Promise<T>, language?: string): Promise<T>;
export declare class AccessControls {
    private readonly authorizations;
    private readonly byEntity;
    constructor(controls: AccessControlModel[] | undefined, authorizations: Authorizations);
    /**
     * The SQL condition of the access controls of an entity for the user of the request, the
     * elements read on `column`; undefined when the entity has no role (every row).
     */
    condition(entity: string, column: (element: string) => {
        sql: RawBuilder<unknown>;
        type: AbapType;
    }): RawBuilder<unknown> | undefined;
    private toSql;
    /** `( E1, … ) = aspect pfcg_auth( OBJECT, F1, …, FILTER = 'v' )`: one authorization of the user grants the row. */
    private pfcg;
}
