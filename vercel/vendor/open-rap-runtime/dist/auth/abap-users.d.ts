/**
 * The ABAP user names of the users of the identity provider (D114). ABAP knows a user by a name of
 * at most 12 characters (sy-uname, CreatedBy, `aspect user`); the identity provider by an
 * identifier of any length (an e-mail, a `sub`). A name cut to 12 characters could give two people
 * the same ABAP user: their documents, their access controls and the checks of the owner.
 *
 * As the business users of SAP BTP, each identifier gets its own ABAP name, kept in
 * `rapt_abap_user` (created at the first use, it is not part of the schema of the business
 * objects): the identifier itself in upper case when it fits in 12 characters and no one has
 * it, otherwise a generated name `CB` + 10 digits (`CB9980000001`), like the user IDs of SAP BTP.
 * A name, once given, never changes.
 */
import type { Database } from "../db/database.js";
import type { User } from "./user.js";
export declare const ABAP_USER_TABLE = "rapt_abap_user";
export declare class AbapUsers {
    private readonly db;
    private ready;
    private readonly names;
    constructor(db: () => Database);
    private table;
    /** The ABAP name of an identifier of the identity provider, given at its first request. */
    name(id: string): Promise<string>;
    /** The user with their own ABAP name. */
    resolve(user: User): Promise<User>;
}
