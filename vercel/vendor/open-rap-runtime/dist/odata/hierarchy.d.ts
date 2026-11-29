/**
 * D108: the recursive hierarchy of an entity set (Aggregation.RecursiveHierarchy and
 * Hierarchy.RecursiveHierarchy): the transformations of `$apply` that OpenUI5 sends for a tree
 * table — ancestors, descendants, orderby, Hierarchy.TopLevels — computed on the nodes of the CDS
 * hierarchy (its view gives their preorder), and the properties LimitedDescendantCount,
 * DistanceFromRoot, DrillState and LimitedRank of each node of the result.
 */
/** An occurrence of a node in the CDS hierarchy (a node with several parents occurs several times). */
export interface Occurrence {
    id: number;
    node: string;
}
/** A forest over occurrences: the roots and the children of each occurrence, in sibling order. */
export interface Forest {
    roots: Occurrence[];
    children: Map<Occurrence, Occurrence[]>;
    parent: Map<Occurrence, Occurrence | undefined>;
}
export type DrillState = "expanded" | "collapsed" | "leaf";
export interface HierarchyNode {
    occurrence: Occurrence;
    LimitedDescendantCount: number;
    DistanceFromRoot: number;
    DrillState: DrillState;
    LimitedRank: number;
}
/** The occurrences of a forest in preorder. */
export declare function preorder(forest: Forest): Occurrence[];
/**
 * The forest of the rows of the hierarchy view, in preorder (`path`: the sibling ranks from the
 * root), restricted to the visible nodes: an occurrence whose parent is not kept is left out with
 * its descendants.
 */
export declare function buildForest(rows: Array<{
    node: string;
    path: Array<number | string>;
}>, visible: (node: string) => boolean): Forest;
/** The forest of the kept occurrences: each one under its nearest kept ancestor, in the same order. */
export declare function restrict(forest: Forest, keep: (o: Occurrence) => boolean): Forest;
/** The number of ancestors of an occurrence in a forest. */
export declare function depthOf(forest: Forest, o: Occurrence): number;
/**
 * `ancestors(…, filter, [distance], [keep start])`: the matching occurrences (with keep start) and
 * their ancestors, up to `distance` levels above them.
 */
export declare function ancestors(forest: Forest, matches: (o: Occurrence) => boolean, distance: number | undefined, keepStart: boolean): Forest;
/**
 * `descendants(…, filter, [distance], [keep start])`: the descendants of the matching occurrences,
 * up to `distance` levels below them, and the matching ones with keep start.
 */
export declare function descendants(forest: Forest, matches: (o: Occurrence) => boolean, distance: number | undefined, keepStart: boolean): Forest;
/** `orderby(…)`: the siblings sorted, stably (ties keep the order of SIBLINGS ORDER BY). */
export declare function orderSiblings(forest: Forest, compare: (a: Occurrence, b: Occurrence) => number): Forest;
/**
 * Hierarchy.TopLevels: the occurrences with less than `levels` ancestors, then the nodes of
 * ExpandLevels expanded (by their levels, all of them for null) or collapsed (0), and the ancestors
 * of the nodes of Show expanded; in preorder.
 */
export declare function topLevels(forest: Forest, options: {
    levels?: number;
    expandLevels?: Array<{
        nodeId: string;
        levels: number | null;
    }>;
    show?: string[];
}): HierarchyNode[];
/** The whole forest, every node expanded (a request without TopLevels). */
export declare function allLevels(forest: Forest, unlimited: Forest): HierarchyNode[];
