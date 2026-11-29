/**
 * The business objects of the model as the managed runtime sees them: for each entity of a
 * managed BDEF, its persistent table, keys, parent, lock and authorization masters, ETag and
 * administrative fields.
 */
import { type AdminSemantics, type AssociationModel, type BehaviorModel, type EntityBehaviorModel, type EntityModel, type FieldCharacteristic, type FieldModel, type Model, type TableModel } from "@open-rap/model";
import type { Row } from "./types.js";
export interface BoAssociation {
    name: string;
    /** 1-based index among the associations of the source entity that stay in the BDEF (`bN`). */
    index: number;
    kind: AssociationModel["kind"];
    target: BoEntity;
    /** Source field → target field. */
    on: Array<{
        source: string;
        target: string;
    }>;
    collection: boolean;
    behavior?: EntityBehaviorModel["associations"][number];
}
export interface BoEntity {
    bdef: BehaviorModel;
    behavior: EntityBehaviorModel;
    entity: EntityModel;
    /** 1-based index in the BDEF (the `eN` of the derived types). */
    index: number;
    /** Name of the derived types interface (upper case, the key of abap.Classes). */
    iface: string;
    /** Where the instances are read and locked: the persistent table, or the CDS view (unmanaged save). */
    table: TableModel;
    /** CDS field → column of `table` (lower case for a table). */
    columns: Map<string, string>;
    /** Who writes the instances: the runtime, the runtime and save_modified, save_modified alone. */
    saving: "managed" | "additional" | "unmanaged";
    /** The table of `mapping for` (or the persistent table), for INSERT … MAPPING FROM ENTITY. */
    mapped?: {
        table: TableModel;
        columns: Map<string, string>;
    };
    keys: FieldModel[];
    fields: FieldModel[];
    associations: BoAssociation[];
    /** The to-parent association, for child entities. */
    parent?: BoAssociation;
    compositions: BoAssociation[];
    admin: Partial<Record<AdminSemantics, string>>;
    /** Own ETag field (`etag master F`). */
    etagField?: string;
}
export declare class BoModel {
    readonly model: Model;
    readonly entities: BoEntity[];
    private readonly byName;
    constructor(model: Model);
    find(entity: string): BoEntity | undefined;
    get(entity: string): BoEntity;
    /** An entity of a BDEF by alias or entity name. */
    inBdef(bdef: string, name: string): BoEntity | undefined;
    association(bo: BoEntity, name: string): BoAssociation | undefined;
    root(bo: BoEntity): BoEntity;
    /** The entity whose lock covers `bo` (`lock dependent by` up to a `lock master`). */
    lockMaster(bo: BoEntity): BoEntity;
    /** The entity whose authorization handlers check `bo`. */
    authorizationMaster(bo: BoEntity): BoEntity;
    /** The entity whose ETag field covers `bo`. */
    etagMaster(bo: BoEntity): BoEntity;
    private master;
    characteristics(bo: BoEntity, field: string): FieldCharacteristic[];
    field(bo: BoEntity, name: string): FieldModel | undefined;
}
/** Canonical key string of an instance (its key values in key order). */
/** The entity whose BDEF mapping (or persistent table) is the table `name`. */
export declare function entityOfTable(model: BoModel, name: string): BoEntity | undefined;
export declare function keyString(bo: BoEntity, row: Row): string;
export declare function keyOf(bo: BoEntity, row: Row): Row;
