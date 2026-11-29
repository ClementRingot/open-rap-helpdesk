/** OData $batch in multipart/mixed format: parsing of requests and serialization of responses. */
export interface BatchRequestPart {
    method: string;
    /** URL as written in the part, relative to the service root (or absolute). */
    url: string;
    headers: Record<string, string>;
    body: string;
    contentId?: string;
}
export type BatchItem = {
    kind: "request";
    request: BatchRequestPart;
} | {
    kind: "changeset";
    requests: BatchRequestPart[];
};
export interface BatchResponsePart {
    status: number;
    statusText?: string;
    headers: Record<string, string>;
    body?: string;
    contentId?: string;
}
export type BatchResponseItem = {
    kind: "response";
    response: BatchResponsePart;
} | {
    kind: "changeset";
    responses: BatchResponsePart[];
};
export declare function boundaryOf(contentType: string | undefined): string;
export declare function parseBatch(body: string, contentType: string | undefined): BatchItem[];
export declare function serializeBatch(items: BatchResponseItem[]): {
    contentType: string;
    body: string;
};
/** Whether the body of a $batch is a JSON batch (OData 4.01). */
export declare function isJsonBatch(contentType: string | undefined): boolean;
/**
 * Parses a JSON batch: the requests of an atomicity group become a change set (they must be next
 * to each other); the id of a request is its Content-ID, referenced as `$<id>` in a later URL.
 */
export declare function parseJsonBatch(body: string): BatchItem[];
/** The responses of a JSON batch, in the order of the requests, with their id and atomicity group. */
export declare function serializeJsonBatch(items: Array<{
    item: BatchItem;
    result: BatchResponseItem;
}>): {
    contentType: string;
    body: string;
};
