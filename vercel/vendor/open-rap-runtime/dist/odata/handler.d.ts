/**
 * Transport-independent OData request handling, shared by the HTTP routes and the parts of a
 * $batch. Reads are served here; writes and operations are delegated to a write handler
 * (the managed RAP runtime).
 */
import type { User } from "../auth/user.js";
import { type BatchRequestPart, type BatchResponsePart } from "./batch.js";
import { type ODataMessage } from "./errors.js";
import { JsonWriter } from "./json.js";
import type { ReadEngine } from "./read.js";
import type { ServiceRuntime, TypeInfo } from "./service.js";
import type { QueryOptions, Segment } from "./uri/ast.js";
export interface ODataRequest {
    method: string;
    /** Path relative to the service root, without query. */
    path: string;
    query: string;
    headers: Record<string, string | undefined>;
    body?: string;
    contentId?: string;
}
export interface ODataResponse {
    status: number;
    headers: Record<string, string>;
    body?: string;
    /** Requests of a change set: the response is rendered once the change set is saved. */
    deferred?: () => Promise<ODataResponse>;
}
export interface HandlerContext {
    user: User;
    ieee754: boolean;
    language: string;
    /** Change set of a $batch: shared by its requests, saved at its end (managed runtime). */
    changeset?: unknown;
    /** Entities created in the change set, by Content-ID: their canonical URL. */
    contentIds?: Map<string, string>;
}
/** The parsed target of a request. */
export interface Target {
    segments: Segment[];
    options: QueryOptions;
}
export interface WriteHandler {
    /** Handles POST, PATCH, PUT, DELETE and operation calls. */
    handle(request: ODataRequest, target: Target, ctx: HandlerContext): Promise<ODataResponse>;
    /**
     * Runs the requests of a change set in one LUW: all succeed or all fail. `run` throws a
     * ChangesetFailure when a request fails; the responses it returns may be deferred.
     */
    changeset(run: (ctx: HandlerContext) => Promise<Array<{
        response: ODataResponse;
        contentId?: string;
    }>>, ctx: HandlerContext): Promise<BatchResponsePart[] | ODataResponse>;
    /** Service root, for the Location headers. */
    setServicePath?(path: string): void;
    /** Instance feature control and other computed values for rows about to be returned. */
    enrich?(info: TypeInfo, rows: Array<Record<string, unknown>>, options: QueryOptions, ctx: HandlerContext): Promise<void>;
}
export declare const JSON_TYPE: (ieee754: boolean) => string;
export declare function isIeee754(headers: Record<string, string | undefined>): boolean;
export declare function jsonResponse(status: number, body: unknown, ieee754: boolean, extra?: Record<string, string>): ODataResponse;
export declare function onInternalError(listener: (error: unknown) => void): void;
export declare function errorResponse(error: unknown, ieee754: boolean): ODataResponse;
/** Success, information and warning messages, for the `sap-messages` response header. */
export declare function sapMessagesHeader(messages: ODataMessage[]): Record<string, string>;
export declare class ODataHandler {
    private readonly service;
    private readonly read;
    private readonly metadata;
    private readonly writes?;
    readonly json: JsonWriter;
    constructor(service: ServiceRuntime, read: ReadEngine, metadata: string, writes?: WriteHandler | undefined);
    parse(request: ODataRequest, ctx: HandlerContext): Target;
    handle(request: ODataRequest, ctx: HandlerContext): Promise<ODataResponse>;
    private write;
    private serviceDocument;
    /** Resolves the segments of a read to an entity set, an optional key and a navigation scope. */
    private resolve;
    /**
     * A property of a single entity (`Travel(…)/Description`), or its raw value (`…/Description/$value`)
     * (D95); undefined when the path is not one.
     */
    private property;
    private get;
    private getResults;
    toRequest(part: BatchRequestPart, servicePath: string): ODataRequest;
    private servicePath;
    setServicePath(path: string): void;
    private batch;
}
/** A request of a change set failed: the whole change set is answered by its error. */
export declare class ChangesetFailure extends Error {
    readonly response: ODataResponse;
    constructor(response: ODataResponse);
}
export declare function toPart(response: ODataResponse, contentId: string | undefined): BatchResponsePart;
