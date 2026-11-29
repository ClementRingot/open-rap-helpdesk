/**
 * Conversions between canonical values (D16) and the data objects of @abaplint/runtime, used by
 * the EML kernel and the handler calls. The ABAP data objects are those of the transpiled code:
 * they are reached through the global `abap` object set by the generated `init.mjs`.
 */
import { type AbapType } from "@open-rap/model";
import type { CanonicalValue } from "../values.js";
/** A data object of @abaplint/runtime (structure, table, elementary value). */
export type AbapData = any;
/** The global ABAP runtime of the transpiled code. */
export declare function abapGlobal(): AbapData;
/** Sets an ABAP data object from a canonical value. */
export declare function setAbapValue(target: AbapData, t: AbapType, value: CanonicalValue | undefined): void;
/** Reads an ABAP data object as a canonical value. */
export declare function getAbapValue(source: AbapData, t: AbapType): CanonicalValue;
/** A component of an ABAP structure (component names are lower case). */
export declare function component(structure: AbapData, name: string): AbapData | undefined;
/** The rows of an ABAP internal table. */
export declare function rowsOf(table: AbapData): AbapData[];
/** Appends a new row (a copy of the row type) filled by `fill`. */
export declare function appendRow(table: AbapData, fill: (row: AbapData) => void): void;
/** `'01'` (if_abap_behv=>mk-on) and other flags of the derived types. */
export declare function isFlagOn(value: AbapData | undefined): boolean;
export declare function setFlag(target: AbapData | undefined, on: boolean): void;
/** A string, ABAP string or character data object as a JavaScript string. */
export declare function abapString(value: AbapData | undefined): string;
