/**
 * Reads of custom entities (decision D43): the query class of the entity
 * (`@ObjectModel.query.implementedBy`) is called with the request of the OData read — filter as
 * ABAP SQL condition and as ranges, sort elements, paging, requested elements, count — and
 * returns the rows through `io_response->set_data`, as in ABAP Cloud.
 */
import { type AbapType, type EntityModel } from "@open-rap/model";
import type { Database } from "../db/database.js";
import type { RapRuntime } from "../rap/runtime.js";
import { type CanonicalValue } from "../values.js";
import type { Row } from "./read.js";
import type { ServiceRuntime, TypeInfo } from "./service.js";
import type { Expr, OrderItem } from "./uri/ast.js";
/** A condition on the elements of a custom entity, values in canonical form. */
export type Cond = {
    kind: "cmp";
    name: string;
    op: "eq" | "ne" | "gt" | "ge" | "lt" | "le";
    value: CanonicalValue;
} | {
    kind: "like";
    name: string;
    pattern: string;
    negated?: boolean;
} | {
    kind: "and" | "or";
    items: Cond[];
} | {
    kind: "not";
    item: Cond;
};
export interface QueryCall {
    filter?: Cond;
    /** Conditions the rows must meet even if the query class ignores them (keys, navigations). */
    scope?: Cond[];
    orderby?: OrderItem[];
    top?: number;
    skip?: number;
    count: boolean;
    data: boolean;
    /** OData properties to read. */
    properties: string[];
    search?: string;
}
export interface QueryResult {
    rows: Row[];
    total?: number;
}
/** A canonical value in the internal format of ABAP (dates YYYYMMDD, booleans X…). */
export declare function abapText(t: AbapType, value: CanonicalValue): string;
export declare class CustomQueries {
    private readonly service;
    private readonly db;
    private readonly rap;
    /** The rows handed over by io_response of the running queries (innermost last). */
    private readonly running;
    constructor(service: ServiceRuntime, db: () => Database, rap: RapRuntime);
    private type;
    /** The element behind an OData property. */
    fieldName(info: TypeInfo, property: string): string;
    /** The condition of an OData $filter. */
    condition(info: TypeInfo, expr: Expr): Cond;
    /** The element of a property path of $filter. */
    private element;
    private literal;
    /** The condition as get_as_sql_string gives it: `( PRODUCTID = 'P1' AND … )`. */
    sql(entity: EntityModel, cond: Cond): string;
    /**
     * The condition as get_as_ranges gives it: one range table per element, the elements combined
     * with AND, the lines of a range with OR. Undefined when it cannot be expressed so.
     */
    ranges(entity: EntityModel, cond: Cond): Map<string, Array<{
        sign: string;
        option: string;
        low: string;
        high: string;
    }>> | undefined;
    private rangeLines;
    /** Reads a custom entity of the service: rows keyed by OData property. */
    select(info: TypeInfo, call: QueryCall): Promise<QueryResult>;
    /**
     * Calls the query class of a custom entity: rows keyed by element. Inside a LUW (the RAP
     * runtime reading the instances of a BO), in that LUW; otherwise in a LUW of its own,
     * serialized with the other ABAP work.
     */
    run(entity: EntityModel, call: QueryCall): Promise<QueryResult>;
    private call;
}
/** Whether a row meets a condition of a scope (equalities, and, or). */
export declare function holds(row: Row, cond: Cond): boolean;
