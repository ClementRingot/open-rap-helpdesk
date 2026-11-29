/**
 * Draft (decision D54): the drafts of a draft BO (`with draft`) are kept in the draft tables, one
 * per entity, with the administrative data of each draft (`rapt_draft_admin`). The OData service
 * reads the active instances and the drafts together (key IsActiveEntity); this module runs the
 * writes on drafts and the actions of the draft:
 *
 * - POST on the root collection creates a draft; POST through a composition of a draft creates a
 *   draft child; PATCH and DELETE change or remove drafts. The logic of the BO runs on the draft
 *   (D81): the determinations on modify after each change, the actions of the application, and
 *   Prepare (the determinations and validations it names), in a transaction whose buffer holds
 *   the draft;
 * - Edit copies an active instance and its compositions into a draft (exclusive: one draft per
 *   instance, in process by one user; a draft unchanged for 15 minutes may be taken over);
 * - Activate applies the draft to the active instances through the managed runtime in the LUW of
 *   the request (creations, changes and deletions of the composition tree; determinations,
 *   validations and the saver run), then removes the draft;
 * - Discard removes the draft, Resume takes it over again.
 *
 * Active instances that have a draft cannot be changed directly (409).
 */
import { type Kysely } from "kysely";
import { type BoEntity } from "../rap/bo.js";
import { type Transaction } from "../rap/transaction.js";
import { type Row } from "../rap/types.js";
import type { HandlerContext, ODataRequest, Target } from "./handler.js";
import type { Outcome, RapWriteHandler } from "./write.js";
/** A draft not changed for this long may be taken over by another user (SAP: 15 minutes). */
export declare const DRAFT_LOCK_MINUTES = 15;
export declare class DraftRuntime {
    private readonly writes;
    constructor(writes: RapWriteHandler);
    private table;
    private isDraftSet;
    private where;
    private rowOf;
    private draft;
    private children;
    private insert;
    /** The change time of the draft, and its ETag field (the ETag of a draft changes with it). */
    private touch;
    private admin;
    private touchAdmin;
    /** Removes a draft instance and the drafts of its compositions. */
    private remove;
    private removeDraft;
    /** A BO `with collaborative draft` (D59). */
    private collaborative;
    /** Adds a user to the users of a collaborative draft (O: owner, E: editor). */
    private addUser;
    private isUser;
    /** A new draft: its administrative data, and its owner for a collaborative draft. */
    private newDraft;
    private expired;
    /** The draft must be in process by the user. */
    private owned;
    /** The key without IsActiveEntity, and its value (undefined: not given). */
    private split;
    /**
     * The outcome of a request on a draft BO when it concerns drafts or the actions of the draft;
     * undefined when the managed runtime handles it (an active instance), after the lock check.
     */
    route(tx: Transaction, request: ODataRequest, target: Target, ctx: HandlerContext, minimal: boolean): Promise<Outcome | undefined>;
    /** An active instance with a draft cannot be changed directly. */
    private checkNotLocked;
    private checkEtag;
    /** Values of a body for a draft: the fields a consumer may write (keys of a creation included). */
    private draftValues;
    private newRow;
    private createRoot;
    /** The determinations on modify of instances created in a draft (D81). */
    private determineCreated;
    /** Deep insert in a draft: the children given inline. */
    private createInline;
    private foreignKey;
    private createChild;
    private update;
    /** The root of the draft an instance belongs to. */
    private rootOf;
    /** Puts a draft tree in the buffer of a transaction; returns the instances it holds. */
    private materialize;
    /**
     * Runs the logic of the BO on a draft (D81): a transaction of its own holds the draft tree in its
     * buffer (the changes of the active instances, the creations, the deletions); `run` makes its
     * change there, the determinations on modify follow, and the buffer is written back to the draft
     * tables. What the handlers did in the database is rolled back: only the draft tables change.
     */
    private withLogic;
    /** Writes the buffer of a draft transaction to the draft tables. */
    private writeBack;
    /** An action of the application on a draft instance (D81). */
    private actionOnDraft;
    /** Prepare (D81): the determinations and validations of `draft determine action Prepare`, their messages as state messages. */
    private prepare;
    /**
     * The state messages of a draft (D81): the messages of the validations that ran replace their
     * previous messages on the same instances; a state area without message removes its messages.
     */
    private storeStateMessages;
    /** The state messages of draft instances (D81), by instance (keyString of the base key). */
    stateMessages(db: Kysely<unknown>, bo: BoEntity, keys: Row[]): Promise<Map<string, unknown[]>>;
    private action;
    /** Copies an active instance and its compositions into the draft tables. */
    private copy;
    /** The fields of a draft the activation writes (not those the runtime computes). */
    private writableFields;
    private changed;
    /** Applies a draft to the active instances; returns the key of the active root. */
    private activate;
    private activateChildren;
}
