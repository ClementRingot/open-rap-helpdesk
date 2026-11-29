/**
 * The users of I_BusinessUserBasic (D44): on SAP, the business users of the system; here, the
 * users of the identity provider who used the application, recorded at their first request (and
 * their name and e-mail updated once per process).
 */
import type { Database } from "../db/database.js";
import type { User } from "./user.js";
export declare const BUSINESS_USER_TABLE = "rapt_bususer";
export declare class BusinessUsers {
    private readonly db;
    private readonly seen;
    constructor(db: () => Database);
    /** Records the user (fire and forget: a failure never fails the request). */
    record(user: User): void;
}
