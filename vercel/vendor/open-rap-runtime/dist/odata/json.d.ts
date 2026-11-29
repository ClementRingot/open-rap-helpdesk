/** OData V4 JSON (odata.metadata=minimal): entities, collections, ETags, IEEE754Compatible. */
import { type JsonValue } from "../values.js";
import type { ReadEngine, Row } from "./read.js";
import type { ServiceRuntime, TypeInfo } from "./service.js";
import type { QueryOptions } from "./uri/ast.js";
/** JSON.stringify that writes RawJsonNumber verbatim. */
export declare function stringify(value: JsonValue): string;
/** Hidden member of the rows of an `etag dependent` entity: the ETag field of its master (D32). */
export declare const DEPENDENT_ETAG = "__etag";
/** The ETag of a row: its ETag field, or the one of its master (`etag dependent by`). */
export declare function etagOf(info: TypeInfo, row: Row): string | undefined;
/** The weak ETag of a value of an ETag field. */
export declare function etagValue(value: unknown): string;
export interface JsonContext {
    ieee754: boolean;
}
export declare class JsonWriter {
    private readonly service;
    private readonly read;
    constructor(service: ServiceRuntime, read: ReadEngine);
    entity(info: TypeInfo, row: Row, options: QueryOptions, ctx: JsonContext): Record<string, JsonValue>;
    contextUrl(info: TypeInfo, options: QueryOptions, single: boolean): string;
}
