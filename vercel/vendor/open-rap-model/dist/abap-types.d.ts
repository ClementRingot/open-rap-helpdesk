/**
 * ABAP dictionary types as the IR sees them, and their mapping to OData (Edm) types.
 *
 * `length` is the DDIC length: characters for character-like types, bytes for RAW,
 * digits for packed numbers (DEC, CURR, QUAN).
 */
export type AbapTypeKind = "char" | "numc" | "string" | "sstring" | "dec" | "curr" | "quan" | "int1" | "int2" | "int4" | "int8" | "fltp" | "decfloat16" | "decfloat34" | "dats" | "tims" | "timestamp" | "timestampl" | "utclong" | "raw" | "rawstring" | "cuky" | "unit" | "lang" | "clnt" | "bool";
export interface AbapType {
    kind: AbapTypeKind;
    length?: number;
    decimals?: number;
    /**
     * Data element the type comes from, upper case, when there is one (e.g. SYSUUID_X16); also the
     * CDS simple or enumerated type (D55).
     */
    dataElement?: string;
    /** A CDS enumerated type (D55): its name, upper case (`Model.enumTypes`); the type is its base type. */
    enumType?: string;
}
export type EdmTypeName = "Edm.String" | "Edm.Boolean" | "Edm.Byte" | "Edm.Int16" | "Edm.Int32" | "Edm.Int64" | "Edm.Decimal" | "Edm.Double" | "Edm.Date" | "Edm.TimeOfDay" | "Edm.DateTimeOffset" | "Edm.Guid" | "Edm.Binary";
export interface EdmType {
    type: EdmTypeName;
    maxLength?: number;
    precision?: number;
    scale?: number;
    /** NUMC: the value is a string of digits (Common.IsDigitSequence). */
    digitSequence?: boolean;
    /**
     * Enhanced mode (D55): the property has the OData enumeration type of a CDS enumerated type.
     * `type` stays the Edm type of the base type, the type of the values inside the runtime.
     */
    enum?: EdmEnum;
}
/** An OData enumeration type (D55): members with integral values, each with its CDS base value. */
export interface EdmEnum {
    name: string;
    underlyingType: "Edm.Byte" | "Edm.Int16" | "Edm.Int32";
    members: Array<{
        name: string;
        value: number;
        base: string | number;
        label?: string;
    }>;
}
/** RAW(16) is the RAP UUID type (SYSUUID_X16). */
export declare function isUuid(t: AbapType): boolean;
export declare function isTimestamp(t: AbapType): boolean;
export declare function isCharacterLike(t: AbapType): boolean;
export declare function isNumeric(t: AbapType): boolean;
/** The Edm type a field of this ABAP type is exposed with, following the RAP conventions. */
export declare function edmTypeOf(t: AbapType): EdmType;
/** A short human readable form, used in diagnostics and snapshots: `CHAR(10)`, `DEC(16,2)`. */
export declare function formatAbapType(t: AbapType): string;
