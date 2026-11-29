/**
 * Canonical values (decision D16) and their conversions to and from SQL, OData JSON and OData
 * URL literals.
 *
 * Canonical forms: strings for character-like types (trailing blanks removed), decimals and INT8;
 * numbers for INT1/2/4 and FLTP; booleans; `YYYY-MM-DD` dates, `HH:MM:SS` times and ISO 8601 UTC
 * time stamps with microseconds, `null` when initial; lower-case UUIDs; upper-case hex binaries.
 */
import { type AbapType, type EdmType } from "@open-rap/model";
export type CanonicalValue = string | number | boolean | null;
/** The initial value of an ABAP type, in canonical form. */
export declare function initialValue(t: AbapType): CanonicalValue;
export declare function isInitial(t: AbapType, value: CanonicalValue | undefined): boolean;
/** Time stamp from PostgreSQL (`2026-11-09 12:34:56.123456+00`) or ISO input → canonical ISO UTC. */
export declare function normalizeTimestamp(value: string | Date, precision?: number): string;
/** A value read from PostgreSQL → canonical. */
export declare function fromSql(t: AbapType, value: unknown): CanonicalValue;
/** Canonical → a bind parameter for PostgreSQL. */
export declare function toSql(t: AbapType, value: CanonicalValue): unknown;
/** A number written verbatim in the JSON output (decimals and Int64 without IEEE754Compatible). */
export declare class RawJsonNumber {
    readonly text: string;
    constructor(text: string);
}
export type JsonValue = string | number | boolean | null | RawJsonNumber | JsonValue[] | {
    [key: string]: JsonValue;
};
/** The member of an enumeration type (D55) from its name or its integral value: undefined if none. */
export declare function enumMember(edm: EdmType, value: unknown): NonNullable<EdmType["enum"]>["members"][number] | undefined;
/** Canonical → OData JSON value. */
export declare function toJson(edm: EdmType, value: CanonicalValue, ieee754: boolean): JsonValue;
/** OData JSON value of a request body → canonical, with type checks. */
export declare function fromJson(t: AbapType, edm: EdmType, value: unknown, property: string): CanonicalValue;
/** Rounds a decimal to the scale of the field, half away from zero, as ABAP assigns. */
export declare function normalizeDecimal(text: string, scale: number | undefined, property?: string): string;
/** A literal of the URL ($filter, key predicates), already typed by the parser, → canonical for a property. */
export interface UrlLiteral {
    /** `enum`: `Namespace.Type'MEMBER'`, the value is the member (D55). */
    type: "string" | "int" | "decimal" | "date" | "datetime" | "time" | "guid" | "bool" | "null" | "enum";
    value: string | boolean | null;
}
export declare function literalToCanonical(t: AbapType, edm: EdmType, literal: UrlLiteral, property: string): CanonicalValue;
export declare function isTimeValue(value: string): boolean;
