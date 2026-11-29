/**
 * The HTTP client of the behavior pools (decision D31): the kernel side of the clean-room
 * cl_http_destination_provider / cl_web_http_client_manager / if_web_http_client.
 *
 * Destinations come from the environment of the application, one set of variables per
 * destination: `DESTINATION_<NAME>_URL` (required), `DESTINATION_<NAME>_USER` and `_PASSWORD`
 * (basic authentication), `DESTINATION_<NAME>_TOKEN` (bearer), `DESTINATION_<NAME>_HEADERS` (a
 * JSON object of further headers, an API key for example). `<NAME>` is the name of
 * create_by_cloud_destination, or the communication scenario of create_by_comm_arrangement
 * (`<SCENARIO>_<SERVICE_ID>` first when a service ID is given), in upper case, other characters
 * than letters and digits as `_`. The credentials stay in the kernel: the ABAP code only sees the
 * URL.
 */
import { destinationKeys } from "@open-rap/model";
import { type AbapData } from "./convert.js";
export { destinationKeys };
export interface Destination {
    url: string;
    headers: Record<string, string>;
}
export declare function resolveDestination(name: string, env?: NodeJS.ProcessEnv): Destination | undefined;
/** Raises an ABAP exception of the framework with a text (`zrap_text`) and further attributes. */
export declare function raise(name: string, text: string, extra?: Record<string, AbapData>): Promise<never>;
/** URL of a request: the destination, then the path (absolute or relative to it), then the query. */
export declare function requestUrl(base: string, path: string, query: string): string;
export interface Exchange {
    status: number;
    reason: string;
    headers: Headers;
    body: Buffer;
}
/** One HTTP request; a failure of the connection is an Error with the cause. */
export declare function exchange(method: string, url: string, headers: Record<string, string>, body?: string | Buffer, timeoutSeconds?: number): Promise<Exchange>;
export declare function installHttp(kernel: AbapData): void;
