/**
 * The OData V4 view of a service, derived from the IR. The compiler renders it as CSDL
 * ($metadata) and the runtime serves requests with it: both must agree, hence one derivation.
 */
import { type AbapType, type EdmEnum, type EdmType } from "./abap-types.js";
import type { EntityBehaviorModel, EntityModel, FieldCharacteristic, FieldModel, Model } from "./model.js";
export declare const SCHEMA_ALIAS = "SAP__self";
/** The parameter type of Share (collaborative draft, D59): the users to invite. */
export declare const DRAFT_USER_INPUT = "DraftAdministrativeUserInput";
export declare const CONTAINER_NAME = "Container";
export interface ODataProperty {
    name: string;
    /** The CDS element behind the property. */
    field: string;
    edm: EdmType;
    nullable: boolean;
    key: boolean;
    /** Static field control: readonly or managed numbering (Core.Computed). */
    computed: boolean;
    /** readonly : update (Core.Immutable). */
    immutable: boolean;
    /** mandatory or mandatory : create. */
    mandatory: boolean;
    /** features : instance (Common.FieldControl through __FieldControl). */
    dynamic: boolean;
    /** A calculated element (D67): computed by the SQL views, ignored in request bodies. */
    calculated?: true;
}
export interface ODataNavigation {
    name: string;
    /** Entity type of the target, unqualified. */
    targetType: string;
    targetSet: string;
    targetEntity: string;
    kind: "composition" | "toParent" | "association";
    collection: boolean;
    nullable: boolean;
    partner?: string;
    /** Referential constraints (to-one side): property of this type → property of the target. */
    constraints: Array<{
        property: string;
        referencedProperty: string;
    }>;
    /** Join pairs: field of this entity → field of the target. */
    on: Array<{
        source: string;
        target: string;
    }>;
    /** Compositions: the parent may create children through this navigation. */
    insertable: boolean;
    /** Create by association under instance feature control (__CreateByAssociationControl/<nav>, D89). */
    insertableDynamic: boolean;
    /** SiblingEntity (D81): the ON pairs are the keys, and IsActiveEntity is the opposite one. */
    sibling?: true;
}
export interface ODataEntityType {
    name: string;
    /** Exposed CDS entity (projection or view entity). */
    entity: string;
    /** Base view entity carrying the behavior. */
    baseEntity: string;
    keys: string[];
    properties: ODataProperty[];
    navigations: ODataNavigation[];
    /** Property holding the ETag (etag master). */
    etag?: string;
    /**
     * `etag dependent by _Assoc` (D32): the ETag is the one of the master instance, reached by these
     * navigations (to-one), and its property.
     */
    etagPath?: {
        navigations: string[];
        property: string;
    };
    /** Feature control of update/delete (instance or global): __EntityControl. */
    entityControl?: {
        updatable: boolean;
        deletable: boolean;
    };
    /** Actions under instance feature control (`__OperationControl`), `Edit` of a draft root (D89). */
    operationControl: string[];
    /** Compositions whose creation is under instance feature control (`__CreateByAssociationControl`, D89). */
    createByAssociationControl: string[];
    /** Fields under instance feature control. */
    fieldControl: string[];
    /** The state messages (D81): the property SAP__Messages, annotated Common.Messages; every entity type of a BO since D94. */
    stateMessages?: true;
    /** D108: the recursive hierarchy of `@OData.hierarchy.recursiveHierarchy`. */
    recursiveHierarchy?: ODataRecursiveHierarchy;
}
/**
 * D108: an OData recursive hierarchy (Aggregation.RecursiveHierarchy and Hierarchy.RecursiveHierarchy
 * of the same qualifier, the CDS hierarchy): the node property, the navigation to the parent, and
 * the SQL view of the CDS hierarchy, whose rows give the preorder ("$path") of the nodes ("$node").
 */
export interface ODataRecursiveHierarchy {
    qualifier: string;
    hierarchy: string;
    view: string;
    nodeProperty: string;
    parentNavigation: string;
}
/** D108: the properties of Hierarchy.RecursiveHierarchy that OpenUI5 needs, computed per request. */
export declare const HIERARCHY_PROPERTIES: readonly [{
    readonly name: "LimitedDescendantCount";
    readonly edm: EdmType;
}, {
    readonly name: "DistanceFromRoot";
    readonly edm: EdmType;
}, {
    readonly name: "DrillState";
    readonly edm: EdmType;
}, {
    readonly name: "LimitedRank";
    readonly edm: EdmType;
}];
/** D108: the CDS hierarchy named by `@OData.hierarchy.recursiveHierarchy: [{ entity.name: … }]`. */
export declare function recursiveHierarchyName(entity: EntityModel): string | undefined;
/**
 * D108: the recursive hierarchy of an exposed entity, or why it cannot be one: the CDS hierarchy
 * (without parameters, one pair in its ON condition), the element of the entity holding the node
 * (the node element of the hierarchy association) and its to-one self association to the parent.
 */
export declare function recursiveHierarchyOf(model: Model, entity: EntityModel): {
    hierarchy: Omit<ODataRecursiveHierarchy, "parentNavigation"> & {
        parentAssociation: string;
    };
} | {
    error: string;
    code: "CDS002" | "CDS004" | "CDS022";
} | undefined;
export interface ODataEntitySet {
    name: string;
    entityType: string;
    entity: string;
    insertable: boolean;
    updatable: boolean;
    deletable: boolean;
    searchable: boolean;
    /** Search fields (@Search.defaultSearchElement). */
    searchFields: string[];
    /** Exposed implicitly as a value help (D44). */
    valueHelp?: true;
    /** An entity set of a draft BO (D54); `collaborative`: with collaborative draft (D59). */
    draft?: {
        root: boolean;
        collaborative?: true;
    };
    /** DraftAdministrativeData (D54). */
    draftAdministrativeData?: true;
    /**
     * D107: a parameterized view: the entity set is of the type of its parameters (`type`, keys:
     * the parameters), the results are reached by `Set(p=…)/Set`.
     */
    parameters?: {
        type: string;
        properties: ODataProperty[];
    };
}
export interface ODataParameter {
    name: string;
    edm: EdmType;
    nullable: boolean;
    /** A complex type of the service instead of `edm` (Share: Users, D59). */
    complexType?: string;
    collection?: boolean;
}
export interface ODataOperation {
    name: string;
    kind: "action" | "function";
    /** Entity type the operation is bound to. */
    boundType: string;
    /** Static operations are bound to the collection. */
    collectionBound: boolean;
    parameters: ODataParameter[];
    returnType?: {
        type: string;
        entityType: boolean;
        collection: boolean;
        nullable: boolean;
    };
    /** Base entity and action of the behavior. */
    behaviorEntity: string;
    action: string;
    factory: boolean;
    /** features : instance or global (instance actions) → Core.OperationAvailable through __OperationControl. */
    dynamic: boolean;
    /** Edit, Activate, Prepare, Resume, Discard of a draft root (D54): run by the runtime. */
    draft?: true;
}
export interface ODataComplexType {
    name: string;
    properties: ODataParameter[];
}
export interface ODataService {
    namespace: string;
    alias: typeof SCHEMA_ALIAS;
    container: typeof CONTAINER_NAME;
    entityTypes: ODataEntityType[];
    entitySets: ODataEntitySet[];
    operations: ODataOperation[];
    complexTypes: ODataComplexType[];
    /** Enhanced mode (D55): the enumeration types of the CDS enumerated types of the properties. */
    enumTypes: EdmEnum[];
}
export declare function isNullableType(edm: EdmType): boolean;
/** Behavior of an exposed entity: its projection BDEF (if any) and the managed base. */
export interface ExposedBehavior {
    projection?: EntityBehaviorModel;
    base?: EntityBehaviorModel;
    baseEntity: EntityModel;
}
export declare function exposedBehavior(model: Model, entity: EntityModel): ExposedBehavior;
/** Field characteristics of a field, from the base BDEF and the projection BDEF. */
export declare function characteristicsOf(model: Model, entity: EntityModel, field: FieldModel): FieldCharacteristic[];
/** Name under which a projection exposes an element of its base entity. */
export declare function projectedFieldName(model: Model, entity: EntityModel, baseField: string): string | undefined;
/**
 * The ETag of an `etag dependent by _Assoc` entity (D32): the navigations of the exposed entities
 * that project the `by` associations, up to an `etag master`, and the master's ETag property.
 * Undefined when a projection does not expose an association or the ETag of the master.
 */
export declare function dependentEtagPath(model: Model, entity: EntityModel): {
    navigations: string[];
    property: string;
} | undefined;
/**
 * The OData enumeration type of a CDS enumerated type (D55): members named after the constants,
 * valued by the base value when it is an integer, else by position.
 */
export declare function edmEnumOf(model: Model, name: string): EdmEnum | undefined;
/** The Edm type of a field: its base type, with its enumeration type in enhanced mode (D55). */
export declare function edmTypeOfField(model: Model, type: AbapType): EdmType;
export declare function buildODataService(model: Model): ODataService;
export declare function complexTypeName(entity: EntityModel): string;
export declare function operationControlTypeName(entityType: ODataEntityType): string;
export declare function createByAssociationControlTypeName(entityType: ODataEntityType): string;
export declare function fieldControlTypeName(entityType: ODataEntityType): string;
/** Virtual properties of instance feature control. */
export declare const ENTITY_CONTROL = "__EntityControl";
/** The state messages of an instance (D81), a collection of the complex type SAP__Message. */
export declare const STATE_MESSAGES = "SAP__Messages";
export declare const STATE_MESSAGE_TYPE = "SAP__Message";
export declare const OPERATION_CONTROL = "__OperationControl";
/** The creation by association under instance feature control (D89), as on SAP BTP. */
export declare const CREATE_BY_ASSOCIATION_CONTROL = "__CreateByAssociationControl";
export declare const FIELD_CONTROL = "__FieldControl";
