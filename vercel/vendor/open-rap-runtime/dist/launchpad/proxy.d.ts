/**
 * Forwarding of the requests of the launchpad to its applications (decision D37): the launchpad
 * is the only origin the browser sees, as the front-end server of the SAP Fiori launchpad. The UI
 * of an application is mounted at `/apps/<id>/` (the prefix is removed), its services keep their
 * paths. The cookies go with the request: the application reads the session the launchpad opened.
 */
import type { FastifyReply, FastifyRequest } from "fastify";
export interface ForwardOptions {
    /** The mount path of the application (`/apps/travel`): its redirections are rewritten below it. */
    prefix?: string;
    /** Timeout of the request (ms). */
    timeout: number;
    /** Name of the application, for the error message. */
    app: string;
    /** The answer is an OData error when the application cannot be reached (service paths). */
    odata: boolean;
}
/**
 * A redirection of the application, for the browser of the launchpad: `/ui/index.html` becomes
 * `/apps/<id>/ui/index.html`; a login (`/auth/login?returnTo=/ui/…`) goes to the login of the
 * launchpad, back to the page of the application. Other URLs are kept.
 */
export declare function rewriteLocation(location: string, prefix: string): string;
/**
 * The URL of a path of the application (`/ui/index.html?x=1`): below the URL of the application,
 * whatever the path holds (`/http://other.host/` stays a path: no request to another host).
 */
export declare function targetUrl(base: URL, pathAndQuery: string): URL;
/** Sends the request to `target` (the URL of the application with the path and the query) and its answer back. */
export declare function forward(request: FastifyRequest, reply: FastifyReply, target: URL, options: ForwardOptions): Promise<FastifyReply>;
