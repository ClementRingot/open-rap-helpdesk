/** Types shared by the managed RAP runtime, the EML kernel and the OData write handler. */
/** ABAP values of `if_abap_behv=>cause` (hex), in this order. */
export const FAIL_CAUSES = ["unspecific", "unauthorized", "not_found", "locked", "conflict", "readonly", "disabled", "dependency"];
/** RAP responses of an operation or of a whole request. */
export class Responses {
    failed = [];
    reported = [];
    mapped = [];
    invalidated = [];
    add(other) {
        this.failed.push(...other.failed);
        this.reported.push(...other.reported);
        this.mapped.push(...other.mapped);
        this.invalidated.push(...other.invalidated);
        return this;
    }
    get hasFailed() {
        return this.failed.length > 0;
    }
}
export const LOCAL_MODE = { local: true, privileged: false, external: false };
export const EML_MODE = { local: false, privileged: false, external: false };
export const ODATA_MODE = { local: false, privileged: false, external: true };
/** An error of the RAP runtime that ends the request (an ABAP short dump on a system). */
export class RapRuntimeError extends Error {
}
//# sourceMappingURL=types.js.map