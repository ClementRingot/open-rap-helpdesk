/**
 * ABAP dictionary types as the IR sees them, and their mapping to OData (Edm) types.
 *
 * `length` is the DDIC length: characters for character-like types, bytes for RAW,
 * digits for packed numbers (DEC, CURR, QUAN).
 */
/** RAW(16) is the RAP UUID type (SYSUUID_X16). */
export function isUuid(t) {
    return t.kind === "raw" && t.length === 16;
}
export function isTimestamp(t) {
    return t.kind === "timestamp" || t.kind === "timestampl" || t.kind === "utclong";
}
export function isCharacterLike(t) {
    return ["char", "numc", "string", "sstring", "cuky", "unit", "lang", "clnt"].includes(t.kind);
}
export function isNumeric(t) {
    return ["dec", "curr", "quan", "int1", "int2", "int4", "int8", "fltp", "decfloat16", "decfloat34"].includes(t.kind);
}
/** The Edm type a field of this ABAP type is exposed with, following the RAP conventions. */
export function edmTypeOf(t) {
    switch (t.kind) {
        case "char":
        case "sstring":
        case "cuky":
        case "unit":
        case "lang":
        case "clnt":
            return t.length !== undefined ? { type: "Edm.String", maxLength: t.length } : { type: "Edm.String" };
        case "numc":
            return { type: "Edm.String", maxLength: t.length ?? 1, digitSequence: true };
        case "string":
            return { type: "Edm.String" };
        case "bool":
            return { type: "Edm.Boolean" };
        case "int1":
            return { type: "Edm.Byte" };
        case "int2":
            return { type: "Edm.Int16" };
        case "int4":
            return { type: "Edm.Int32" };
        case "int8":
            return { type: "Edm.Int64" };
        case "dec":
        case "curr":
        case "quan":
            return { type: "Edm.Decimal", precision: t.length ?? 16, scale: t.decimals ?? 0 };
        case "decfloat16":
            return { type: "Edm.Decimal", precision: 16 };
        case "decfloat34":
            return { type: "Edm.Decimal", precision: 34 };
        case "fltp":
            return { type: "Edm.Double" };
        case "dats":
            return { type: "Edm.Date" };
        case "tims":
            return { type: "Edm.TimeOfDay" };
        case "timestamp":
            return { type: "Edm.DateTimeOffset", precision: 0 };
        case "timestampl":
        case "utclong":
            return { type: "Edm.DateTimeOffset", precision: 7 };
        case "raw":
            return isUuid(t) ? { type: "Edm.Guid" } : { type: "Edm.Binary", ...(t.length !== undefined ? { maxLength: t.length } : {}) };
        case "rawstring":
            return { type: "Edm.Binary" };
    }
}
/** A short human readable form, used in diagnostics and snapshots: `CHAR(10)`, `DEC(16,2)`. */
export function formatAbapType(t) {
    const base = t.kind.toUpperCase();
    if (t.length === undefined) {
        return base;
    }
    return t.decimals ? `${base}(${t.length},${t.decimals})` : `${base}(${t.length})`;
}
//# sourceMappingURL=abap-types.js.map