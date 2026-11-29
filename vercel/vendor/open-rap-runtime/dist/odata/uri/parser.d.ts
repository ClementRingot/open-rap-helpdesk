/**
 * Chevrotain grammar of OData URL expressions: $filter, $orderby, $select, $expand (with nested
 * options), key predicates and function parameters. Resource paths are split by hand.
 */
import type { ApplyStep, ExpandItem, Expr, HierarchyStep, KeyPredicate, OrderItem, QueryOptions, Segment } from "./ast.js";
export declare const parseFilter: (text: string) => Expr;
export declare const parseOrderby: (text: string) => OrderItem[];
export declare const parseSelect: (text: string) => string[][];
export declare const parseExpand: (text: string) => ExpandItem[];
export declare const parseKeyPredicate: (text: string) => KeyPredicate;
export declare const parseParameters: (text: string) => Array<{
    name: string;
    value: Expr;
}>;
export declare function parseApply(text: string): ApplyStep[];
/** D108: a transformation of a recursive hierarchy. */
export declare function isHierarchical(step: ApplyStep): step is HierarchyStep;
/** Splits a query string without turning `+` into a space (OData URLs percent-encode it). */
export declare function parseQueryString(query: string): Map<string, string>;
/** System query options of the request; custom options (sap-client, …) are ignored. */
export declare function parseQueryOptions(query: Map<string, string>): QueryOptions;
/** Splits the resource path into segments (outside parentheses and string literals). */
export declare function splitPath(path: string): string[];
/**
 * Parses the resource path (already relative to the service root, percent-decoded per segment):
 * `Travel(…)/_Booking`, `Travel/$count`, `Travel(…)/ns.action`, `$1/_Booking`.
 */
export declare function parseResourcePath(path: string, isEntitySet: (name: string) => boolean, namespace: string): Segment[];
