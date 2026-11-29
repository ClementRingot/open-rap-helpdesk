/** Runtime view of the OData service: the shared derivation of the model plus fast lookups. */
import { type EdmType, type EntityModel, type FieldModel, type Model, type ODataEntitySet, type ODataEntityType, type ODataNavigation, type ODataOperation, type ODataProperty, type ODataService } from "@open-rap/model";
import { type CanonicalValue } from "../values.js";
import type { KeyPredicate } from "./uri/ast.js";
export interface TypeInfo {
    type: ODataEntityType;
    set: ODataEntitySet;
    entity: EntityModel;
    /** SQL view of the exposed entity. */
    view: string;
    properties: Map<string, {
        property: ODataProperty;
        field: FieldModel;
    }>;
    navigations: Map<string, ODataNavigation>;
}
export type Key = Record<string, CanonicalValue>;
export declare class ServiceRuntime {
    readonly model: Model;
    readonly odata: ODataService;
    private readonly bySet;
    private readonly byType;
    constructor(model: Model);
    get namespace(): string;
    isEntitySet(name: string): boolean;
    set(name: string): TypeInfo;
    type(name: string): TypeInfo;
    sets(): TypeInfo[];
    navigationTarget(info: TypeInfo, navigation: string): {
        navigation: ODataNavigation;
        target: TypeInfo;
    };
    operation(info: TypeInfo, name: string, collectionBound: boolean): ODataOperation;
    property(info: TypeInfo, name: string): {
        property: ODataProperty;
        field: FieldModel;
    };
    edm(info: TypeInfo, name: string): EdmType;
    /** Canonical key values of a key predicate. */
    key(info: TypeInfo, predicate: KeyPredicate): Key;
    /** D107: whether a view reads, through its data sources, a parameterized view. */
    needsParameters(info: TypeInfo): boolean;
    /**
     * D107: the settings of the transaction a read of a parameterized view needs: the values of its
     * parameters (from the key predicate of `View(p=…)/Set`, or the session for a system field), then
     * those the view passes to its parameterized data sources.
     */
    parameterSettings(info: TypeInfo, predicate: KeyPredicate | undefined, session: {
        user: string;
        language: string;
        date: string;
    }): Array<[string, string]>;
    private literal;
    /** `Travel(3f25…)` or `Travel(A='x',B=1)`: the canonical URL of an instance, relative to the service root. */
    keyPredicate(info: TypeInfo, key: Key): string;
    edmOfField(field: FieldModel): EdmType;
}
