/**
 * The managed RAP runtime of a generated application: the transpiled behavior pools, the EML
 * kernel and the LUWs.
 *
 * ABAP runs one LUW at a time (decision D11: the runtime of @abaplint/runtime has a global state,
 * sy-* and static attributes); the calls made by a LUW's own handlers are re-entrant because they
 * run inside it (AsyncLocalStorage carries the LUW).
 */
import { type Kysely } from "kysely";
import { type Model } from "@open-rap/model";
import { AbapBridge } from "../abap/bridge.js";
import { Authorizations } from "../auth/authorizations.js";
import type { User } from "../auth/user.js";
import { BoModel } from "./bo.js";
import { Transaction, type TransactionServices } from "./transaction.js";
import { Responses, type AccessMode } from "./types.js";
/** An EML statement being executed (between ZRAP_EML=>begin and =>end). */
export interface Statement {
    bdef: string;
    mode: AccessMode;
    responses: Responses;
}
/** Work to do once the LUW is committed (background processes, mails, D41). */
export type AfterCommit = (luw: {
    db: Kysely<unknown>;
    user: User;
    language: string;
}) => Promise<void>;
/** A LUW of a background process (bgPF, D41): controlled (if_bgmc_op_single) or not. */
export interface BackgroundLuw {
    controlled: boolean;
    /** COMMIT ENTITIES ran (the save sequence). */
    committed: boolean;
    /** ROLLBACK ENTITIES ran: the LUW is rolled back at the end of the operation. */
    rolledBack: boolean;
    /** The responses of the last COMMIT ENTITIES, for RESPONSE OF. */
    responses?: Responses;
}
export interface LuwContext {
    tx: Transaction;
    user: User;
    language: string;
    statements: Statement[];
    afterCommit: AfterCommit[];
    background?: BackgroundLuw;
}
export declare class RapRuntime {
    readonly model: Model;
    readonly bo: BoModel;
    readonly bridge: AbapBridge;
    /** The authorizations of the users: AUTHORITY-CHECK (D34); the roles of the model by default. */
    authorizations: Authorizations;
    private readonly storage;
    private tail;
    private lastMicros;
    /** Reads the instances of custom entities (D43), set by the OData reads of the application. */
    customRead?: TransactionServices["customRead"];
    /** Work started after commits that has not ended yet (see idle). */
    private readonly pending;
    private constructor();
    /**
     * Loads the transpiled behavior pools of the model (`abap/` folder), installs the kernel and the
     * database of the ABAP SQL (decision D26) and the texts of the message classes (MESSAGE … INTO).
     */
    static load(model: Model, abapDir: string): Promise<RapRuntime>;
    /** Whether the caller runs in a LUW (ABAP code, the RAP runtime). */
    inLuw(): boolean;
    /** The LUW of the running ABAP code. */
    context(): LuwContext;
    /** Time stamps of the administrative fields: ISO UTC with microseconds, strictly increasing. */
    now(): string;
    /**
     * Runs `fn` in a new LUW: one database transaction (committed when `fn` returns, rolled back when
     * it throws), ABAP serialized with the other LUWs. After the commit, the work the LUW registered
     * (background processes, mails) starts, each in its own LUW.
     */
    transaction<T>(db: Kysely<unknown>, user: User, language: string, fn: (tx: Transaction) => Promise<T>, options?: {
        background?: BackgroundLuw;
    }): Promise<T>;
    /**
     * A transaction of its own on the database connection of the running LUW, with an empty buffer
     * (D81): the logic of the BO runs on a draft held in that buffer; it never saves. The handlers
     * it calls see it through the context of the LUW.
     */
    shadow<T>(db: Kysely<unknown>, user: User, fn: (tx: Transaction) => Promise<T>): Promise<T>;
    /** Starts work after the current request (its failure is the work's own business). */
    private start;
    /** Resolves when the work started after commits has ended (tests, shutdown). */
    idle(): Promise<void>;
}
