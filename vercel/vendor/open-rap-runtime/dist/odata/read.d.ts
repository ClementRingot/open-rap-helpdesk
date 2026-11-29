/**
 * Reads: OData query options → parameterized SQL on the views of the CDS entities (decision D4).
 * Identifiers come from the model (white list), values are bound parameters.
 */
import { type RawBuilder } from "kysely";
import type { Database } from "../db/database.js";
import { type CanonicalValue } from "../values.js";
import type { CustomQueries } from "./custom.js";
import { type AccessControls } from "./access.js";
/** The deepest nesting of $expand (D82). */
export declare const MAX_EXPAND_DEPTH = 5;
import type { Key, ServiceRuntime, TypeInfo } from "./service.js";
import type { Expr, QueryOptions } from "./uri/ast.js";
export type Row = {
    [property: string]: CanonicalValue | Row | Row[] | number | undefined;
};
/** Rows read for one level, with the counts of expanded collections. */
export interface ReadResult {
    rows: Row[];
    count?: number;
}
export declare class ReadEngine {
    private readonly service;
    private readonly db;
    /** The access controls (DCL) of the entities, for the user of the request (D35). */
    private readonly access?;
    /** The query classes of the custom entities (D43), when the application has a RAP runtime. */
    queries?: CustomQueries;
    /** Scopes on custom entities: the SQL placeholder stands for a condition given to the query class. */
    private readonly customScopes;
    /** D103: views use the user or the language of the request ($session.user, system_language). */
    private readonly session;
    constructor(service: ServiceRuntime, db: () => Database, 
    /** The access controls (DCL) of the entities, for the user of the request (D35). */
    access?: AccessControls | undefined);
    /**
     * Runs a query of a read: when views read $session.user or system_language (D103), in a
     * transaction where rapt.user and rapt.language are those of the request.
     */
    private run;
    private customScope;
    private customQueries;
    /** Equalities on properties, as a condition on the elements of the custom entity. */
    private equalities;
    private scopeConditions;
    private customCollection;
    private customExpand;
    private column;
    private operand;
    /** A literal bound to the type of the other side of a comparison. */
    private bind;
    private stringArgument;
    private likePattern;
    private call;
    condition(info: TypeInfo, alias: string, expr: Expr): RawBuilder<unknown>;
    /**
     * `nav/any(v: …)`, `nav/all(v: …)` (D82): EXISTS on the view of the collection, with the join of
     * the navigation, the drafts of the user and the access controls of the target; members of `v`
     * are the instance of the collection, the others the instance of the query ($it).
     */
    private lambda;
    /** `$search`: every term must be found in one of the search fields (case-insensitive). */
    private search;
    /** The condition of the access controls of the entity for the user of the request, if any. */
    private accessCondition;
    /** The variables of the lambdas being translated (D82). */
    private readonly lambdas;
    private lambdaCount;
    /** Drafts (D54): the active instances, and the drafts in process by the user (or shared with them, D59). */
    private draftVisibility;
    /** The join of a navigation, target `inner` to source `outer`; SiblingEntity (D81): the opposite IsActiveEntity. */
    private joinConditions;
    private where;
    private orderBy;
    /** Properties to read: the selected ones, the keys, the ETag and the fields joins need. */
    selectedProperties(info: TypeInfo, options: QueryOptions, needed?: string[]): string[];
    private rowFrom;
    /**
     * The ETag of an `etag dependent` entity (D32): the ETag field of the master instance, read by
     * scalar sub-queries along the to-one navigations of the path.
     */
    private dependentEtag;
    /** The columns of a query: the properties, and the ETag of an `etag dependent` entity. */
    /** A property of a row: its column, or (D87) a boolean computed for the user of the request. */
    private propertySql;
    private columns;
    /** Conditions selecting one instance on the alias t0. */
    keyConditions(info: TypeInfo, key: Key): RawBuilder<unknown>[];
    private keyCondition;
    /** Reads a collection of an entity set, optionally restricted to the targets of a navigation. */
    readCollection(info: TypeInfo, options: QueryOptions, scope?: RawBuilder<unknown>[], withCount?: boolean): Promise<ReadResult>;
    /**
     * `$apply` (D52): the groups of the dimensions with their aggregates, after the filters of
     * `$apply` and `$filter` (on the instances), with the access controls; `$orderby` on the
     * dimensions and the aliases, `$top`, `$skip`, `$count` (number of groups).
     */
    readAggregated(info: TypeInfo, options: QueryOptions, scope?: RawBuilder<unknown>[]): Promise<{
        rows: Array<Record<string, CanonicalValue | number>>;
        count?: number;
        properties: string[];
        aliases: string[];
    }>;
    /**
     * D108: a request on the recursive hierarchy of the entity set: the transformations of `$apply`
     * (ancestors, descendants, orderby, TopLevels, as OpenUI5 sends them) computed on the nodes of the
     * CDS hierarchy that the user may read, then `$skip`, `$top`, `$count` on the result in preorder;
     * each row with its hierarchy properties.
     */
    readHierarchy(info: TypeInfo, options: QueryOptions, scope?: RawBuilder<unknown>[]): Promise<ReadResult>;
    count(info: TypeInfo, options: QueryOptions, scope?: RawBuilder<unknown>[]): Promise<number>;
    readOne(info: TypeInfo, key: Key, options: QueryOptions): Promise<Row | undefined>;
    /** Scope of a navigation from a source instance: conditions on the target alias t0. */
    navigationScope(source: TypeInfo, key: Key, navigation: string): Promise<{
        target: TypeInfo;
        scope: RawBuilder<unknown>[];
        collection: boolean;
    } | undefined>;
    private neededForExpand;
    /**
     * $expand: one query per navigation and per level for all the rows of the page, nested to
     * MAX_EXPAND_DEPTH levels (D82).
     */
    private expand;
}
