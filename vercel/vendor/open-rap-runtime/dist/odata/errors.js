/** OData errors and their JSON representation (OData V4 JSON format, with the SAP extensions UI5 reads). */
/** `@Common.numericSeverity`: 1 success, 2 info, 3 warning, 4 error. */
export const NUMERIC_SEVERITY = { success: 1, info: 2, warning: 3, error: 4 };
export class ODataError extends Error {
    status;
    code;
    target;
    headers;
    details;
    constructor(status, code, message, target, details = [], headers = {}) {
        super(message);
        this.status = status;
        this.code = code;
        this.target = target;
        this.headers = headers;
        this.details = details;
    }
    toJSON() {
        const error = { code: this.code, message: this.message };
        if (this.target !== undefined) {
            error["target"] = this.target;
        }
        error["@Common.numericSeverity"] = NUMERIC_SEVERITY.error;
        if (this.details.length > 0) {
            error["details"] = this.details.map((d) => {
                const detail = { code: d.code, message: d.message };
                if (d.target !== undefined) {
                    detail["target"] = d.target;
                }
                detail["@Common.numericSeverity"] = NUMERIC_SEVERITY[d.severity];
                return detail;
            });
        }
        return { error };
    }
}
export const notFound = (what) => new ODataError(404, "NOT_FOUND", `${what} not found`);
export const badRequest = (message, target) => new ODataError(400, "BAD_REQUEST", message, target);
export const notImplemented = (what) => new ODataError(501, "NOT_IMPLEMENTED", `${what} is not supported`);
export const methodNotAllowed = (message) => new ODataError(405, "METHOD_NOT_ALLOWED", message);
//# sourceMappingURL=errors.js.map