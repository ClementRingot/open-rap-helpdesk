/** Types shared by the managed RAP runtime, the EML kernel and the OData write handler. */
import type { CanonicalValue } from "../values.js";
/** An entity instance: CDS field name → canonical value (D16). */
export type Row = Record<string, CanonicalValue>;
export type FailCause = "unspecific" | "unauthorized" | "not_found" | "locked" | "conflict" | "readonly" | "disabled" | "dependency";
/** ABAP values of `if_abap_behv=>cause` (hex), in this order. */
export declare const FAIL_CAUSES: FailCause[];
export type Severity = "E" | "W" | "I" | "S" | " ";
export interface Message {
    severity: Severity;
    text: string;
    /** T100 message, when the message comes from a message class. */
    msgid?: string;
    msgno?: string;
}
/** The operation a failure is about (`%create`, `%update`, `%action-x`…). */
export type FailedOperation = {
    kind: "create" | "update" | "delete";
} | {
    kind: "action";
    name: string;
} | {
    kind: "association";
    name: string;
};
export interface FailedEntry {
    /** Base entity (CDS name) of the instance. */
    entity: string;
    key?: Row;
    cid?: string;
    cause: FailCause;
    operation?: FailedOperation;
}
export interface ReportedEntry {
    entity?: string;
    key?: Row;
    cid?: string;
    message: Message;
    /** Fields (`%element`) and associations the message is about. */
    elements: string[];
    /** `%global`, or a message without instance (`%other`). */
    global: boolean;
    stateArea?: string;
    /** The validation that reported the message (D81: the state messages of a draft). */
    source?: string;
}
/** A reported entry with a state area and without message: the state messages of the area are invalid (D81). */
export interface InvalidatedEntry {
    entity: string;
    key: Row;
    stateArea: string;
}
export interface MappedEntry {
    entity: string;
    cid: string;
    key: Row;
}
/** RAP responses of an operation or of a whole request. */
export declare class Responses {
    failed: FailedEntry[];
    reported: ReportedEntry[];
    mapped: MappedEntry[];
    invalidated: InvalidatedEntry[];
    add(other: Responses): this;
    get hasFailed(): boolean;
}
/** The mode of an EML statement or of an OData request. */
export interface AccessMode {
    /** Activation of a draft (D54): the keys of the draft are kept, managed numbering included. */
    keepKeys?: boolean;
    /** IN LOCAL MODE: no authorization and feature control checks, read-only fields writable. */
    local: boolean;
    /** PRIVILEGED: no authorization checks. */
    privileged: boolean;
    /** The request comes from outside the BO (OData): ETags, read-only fields and internal operations are checked. */
    external: boolean;
}
export declare const LOCAL_MODE: AccessMode;
export declare const EML_MODE: AccessMode;
export declare const ODATA_MODE: AccessMode;
/** An error of the RAP runtime that ends the request (an ABAP short dump on a system). */
export declare class RapRuntimeError extends Error {
}
