/**
 * The kernel side of the clean-room utilities of ABAP Cloud (decision D40): JSON (/ui2/cl_json,
 * xco_cp_json), code pages and encodings, gzip, hashes, random seeds, regular expressions, date
 * and time stamp arithmetic, number ranges and the application log (in the database of the
 * application, in the LUW of the request), and the description of data objects for the RTTS.
 */
import { type Kysely } from "kysely";
import { type AbapData } from "./convert.js";
export interface UtilityServices {
    /** The database of the LUW of the running ABAP code. */
    db(): Kysely<unknown>;
    /** The ABAP name of the user of the LUW. */
    user(): string;
    /** D97: `enhanced` creates a number range interval that is not configured; `standard` raises, as SAP. */
    enhanced?: boolean;
}
type JsonNode = {
    t: "o";
    m: Array<[string, JsonNode]>;
} | {
    t: "a";
    v: JsonNode[];
} | {
    t: "s";
    v: string;
} | {
    t: "n";
    v: string;
} | {
    t: "b";
    v: boolean;
} | {
    t: "z";
};
/** A JSON parser that keeps the numbers as written (no rounding through doubles). */
export declare function parseJson(text: string): JsonNode;
export declare function writeJson(node: JsonNode, indent?: boolean, level?: number): string;
/** ABAP component name → JSON member name, for a pretty mode of /ui2/cl_json (or xco). */
export declare function jsonName(abap: string, mode: string, mappings: Map<string, string>): string;
type CodePage = "utf8" | "utf16le" | "utf16be" | "latin1" | "ascii" | "windows-1252";
export declare function codePage(name: string): CodePage | undefined;
export declare function installUtilities(kernel: AbapData, services: UtilityServices): void;
export {};
