/** OData errors and their JSON representation (OData V4 JSON format, with the SAP extensions UI5 reads). */
export type Severity = "error" | "warning" | "info" | "success";
export interface ODataMessage {
    code: string;
    message: string;
    target?: string;
    severity: Severity;
    /** The message is not about the request resource (e.g. another instance). */
    transition?: boolean;
}
/** `@Common.numericSeverity`: 1 success, 2 info, 3 warning, 4 error. */
export declare const NUMERIC_SEVERITY: Record<Severity, number>;
export declare class ODataError extends Error {
    readonly status: number;
    readonly code: string;
    readonly target?: string | undefined;
    readonly headers: Record<string, string>;
    readonly details: ODataMessage[];
    constructor(status: number, code: string, message: string, target?: string | undefined, details?: ODataMessage[], headers?: Record<string, string>);
    toJSON(): {
        error: Record<string, unknown>;
    };
}
export declare const notFound: (what: string) => ODataError;
export declare const badRequest: (message: string, target?: string) => ODataError;
export declare const notImplemented: (what: string) => ODataError;
export declare const methodNotAllowed: (message: string) => ODataError;
