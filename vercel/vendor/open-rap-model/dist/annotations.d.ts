/**
 * CDS annotations in the IR.
 *
 * CDS annotation names are not case sensitive, so every key of the tree is stored in lower case:
 * `@UI.lineItem: [{ position: 10 }]` becomes `{ ui: { lineitem: [{ position: 10 }] } }`.
 * Values keep their case. Enumeration values keep their `#` prefix (`"#HIGH"`).
 */
export type AnnotationValue = string | number | boolean | null | AnnotationValue[] | AnnotationObject;
export interface AnnotationObject {
    [key: string]: AnnotationValue;
}
export type Annotations = AnnotationObject;
/** Reads an annotation by its dotted path, case-insensitively: `getAnnotation(a, "UI.headerInfo.typeName")`. */
export declare function getAnnotation(annotations: Annotations | undefined, path: string): AnnotationValue | undefined;
export declare function getString(annotations: Annotations | undefined, path: string): string | undefined;
export declare function getBoolean(annotations: Annotations | undefined, path: string): boolean | undefined;
export declare function getArray(annotations: Annotations | undefined, path: string): AnnotationValue[] | undefined;
/**
 * Flattens an annotation tree to its leaf annotations. Arrays are leaves: a metadata extension
 * replaces a whole `@UI.lineItem` array, it does not merge it element by element.
 */
export declare function flattenAnnotations(annotations: Annotations, prefix?: string): Map<string, AnnotationValue>;
/** Sets an annotation by dotted path (lower-cased), creating intermediate objects. */
export declare function setAnnotation(annotations: Annotations, path: string, value: AnnotationValue): void;
/**
 * Merges annotation trees; later trees win, leaf annotation by leaf annotation
 * (see {@link flattenAnnotations}).
 */
export declare function mergeAnnotations(...layers: Array<Annotations | undefined>): Annotations;
