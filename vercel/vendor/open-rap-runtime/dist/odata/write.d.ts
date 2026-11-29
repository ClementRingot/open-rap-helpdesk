/**
 * Writes and operations of the OData service, on the managed RAP runtime: POST (create, deep
 * insert, create through a navigation), PATCH and PUT, DELETE, bound and static actions,
 * functions, change sets of $batch, If-Match, feature control of the rows read (enrich) and the
 * translation of the RAP responses into OData errors and `sap-messages`.
 *
 * One request (or one change set) is one LUW: the operations, the determinations on modify after
 * each request (D21), then the save; responses are rendered once the LUW is committed, from the
 * projection views, so that they show what the database holds.
 */
import { type ActionModel, type ODataOperation } from "@open-rap/model";
import type { Kysely } from "kysely";
import { type BoEntity } from "../rap/bo.js";
import type { RapRuntime } from "../rap/runtime.js";
import { type ActionResult, type Transaction } from "../rap/transaction.js";
import { Responses, type ReportedEntry, type Row } from "../rap/types.js";
import { type JsonValue } from "../values.js";
import type { BatchResponsePart } from "./batch.js";
import { ODataError, type ODataMessage } from "./errors.js";
import { type HandlerContext, type ODataRequest, type ODataResponse, type Target, type WriteHandler } from "./handler.js";
import type { ReadEngine } from "./read.js";
import type { Key, ServiceRuntime, TypeInfo } from "./service.js";
import type { QueryOptions } from "./uri/ast.js";
/** An entity set and the managed entity behind it. */
export interface SetInfo {
    info: TypeInfo;
    bo: BoEntity;
    /** OData property → base field. */
    toBase: Map<string, string>;
    /** Base field → OData property. */
    toProperty: Map<string, string>;
}
/** What a request did, to be rendered once the LUW is committed. */
export interface Outcome {
    status: number;
    /** The entity to return (read after the commit). */
    entity?: {
        set: SetInfo;
        key: Key;
    };
    /** Entities to return as a collection. */
    entities?: Array<{
        set: SetInfo;
        key: Key;
    }>;
    /** A complex value (action result of an abstract entity). */
    complex?: {
        value: Record<string, JsonValue> | Array<Record<string, JsonValue>>;
        context: string;
    };
    location?: string;
    messages: ODataMessage[];
    options: QueryOptions;
    minimal: boolean;
    /** `Prefer: handling=strict` (D88): echoed in Preference-Applied, as SAP does. */
    strict?: boolean;
}
export declare class RapWriteHandler implements WriteHandler {
    readonly service: ServiceRuntime;
    private readonly read;
    private readonly db;
    readonly rap: RapRuntime;
    readonly sets: Map<string, SetInfo>;
    private readonly json;
    private servicePath;
    /** The drafts of the draft BOs (D54). */
    private readonly drafts;
    constructor(service: ServiceRuntime, read: ReadEngine, db: Kysely<unknown>, rap: RapRuntime);
    setServicePath(path: string): void;
    setInfo(info: TypeInfo): SetInfo;
    /** The entity set exposing a base entity. */
    setOfBase(entity: string): SetInfo | undefined;
    baseKey(set: SetInfo, key: Key): Row;
    projectedKey(set: SetInfo, key: Row): Key;
    /** D109: the outcome with the final key of an instance created with late numbering. */
    private finalOutcome;
    path(set: SetInfo, key: Key): string;
    handle(request: ODataRequest, target: Target, ctx: HandlerContext): Promise<ODataResponse>;
    changeset(run: (ctx: HandlerContext) => Promise<Array<{
        response: ODataResponse;
        contentId?: string;
    }>>, ctx: HandlerContext): Promise<BatchResponsePart[] | ODataResponse>;
    private messagesOf;
    private luw;
    /** The save sequence; an error (and a rollback) when it fails. Returns the other messages. */
    private save;
    private execute;
    private executeRequest;
    /** Determinations on modify at the end of a request (D21). */
    determine(tx: Transaction, previous: Responses): Promise<void>;
    /**
     * The entity set, key, and the navigation of a write's resource path. Navigations are followed
     * in the LUW, which sees the instances created earlier in the change set (`$1/_Booking`).
     */
    private resolve;
    /** Properties of a request body → base values and the fields given. */
    values(set: SetInfo, body: Record<string, unknown>, replace: boolean): {
        values: Row;
        fields: Set<string>;
        navigations: Map<string, unknown>;
    };
    private createDeep;
    /** Deep insert: the children given inline, created by association with %cid_ref. */
    private createChildren;
    associationOf(set: SetInfo, navigation: string): NonNullable<ReturnType<RapRuntime["bo"]["association"]>>;
    private createBy;
    /** If-Match against the current ETag of the instance (in the LUW). */
    private checkEtag;
    private operation;
    /** The parameters of an action, from the body of the request (D81: also for an action on a draft). */
    actionParameters(operation: ODataOperation, action: ActionModel, request: ODataRequest): Row;
    actionResult(base: Outcome, set: SetInfo, resultEntity: string, operation: ODataOperation, results: ActionResult[]): Outcome;
    private setOf;
    private parameters;
    failIf(responses: Responses, set: SetInfo, key: Key | undefined): void;
    /** Messages of the RAP responses, with their OData targets. */
    messages(reported: ReportedEntry[], resource: {
        set: SetInfo;
        key: Row;
    } | undefined, severities?: Set<string>): ODataMessage[];
    /** `Field` for the resource of the request, `/Set(key)/Field` for another instance. */
    private target;
    /** The OData error of failed RAP responses. */
    error(responses: Responses, resource: {
        set: SetInfo;
        key: Row;
    } | undefined): ODataError;
    private genericMessage;
    private render;
    /** Whether the user may create instances of each entity set that allows creation. */
    permissions(ctx: HandlerContext): Promise<Record<string, {
        create: boolean;
    }>>;
    enrich(info: TypeInfo, rowsRead: Array<Record<string, unknown>>, options: QueryOptions, ctx: HandlerContext): Promise<void>;
}
