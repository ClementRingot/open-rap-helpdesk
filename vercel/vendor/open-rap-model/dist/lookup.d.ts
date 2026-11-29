/** Case-insensitive lookups over the IR. */
import type { AssociationModel, BehaviorModel, EntityBehaviorModel, EntityModel, EntitySetModel, FieldModel, Model, TableModel } from "./model.js";
export declare const same: (a: string, b: string) => boolean;
export declare function findEntity(model: Pick<Model, "entities">, name: string): EntityModel | undefined;
export declare function getEntity(model: Pick<Model, "entities">, name: string): EntityModel;
export declare function findTable(model: Pick<Model, "tables">, name: string): TableModel | undefined;
export declare function findField(entity: EntityModel, name: string): FieldModel | undefined;
export declare function findAssociation(entity: EntityModel, name: string): AssociationModel | undefined;
export declare function keyFields(entity: EntityModel): FieldModel[];
export declare function findEntitySet(model: Pick<Model, "service">, name: string): EntitySetModel | undefined;
export declare function entitySetOfEntity(model: Pick<Model, "service">, entity: string): EntitySetModel | undefined;
export interface BehaviorLookup {
    behavior: BehaviorModel;
    entity: EntityBehaviorModel;
    /** 1-based position of the entity in the BDEF: the index used by the derived type names. */
    index: number;
}
/** The behavior of a CDS entity, in managed or projection BDEFs. */
export declare function findEntityBehavior(model: Pick<Model, "behaviors">, entityName: string): BehaviorLookup | undefined;
/** Resolves an alias or an entity name inside one BDEF. */
export declare function findEntityBehaviorInBdef(behavior: BehaviorModel, aliasOrEntity: string): BehaviorLookup | undefined;
export declare function findBehavior(model: Pick<Model, "behaviors">, name: string): BehaviorModel | undefined;
/** The base (projected) entity of a projection, following the chain down to a view entity. */
export declare function baseEntityOf(model: Pick<Model, "entities">, entity: EntityModel): EntityModel;
/** The field of the base view entity a projection field ends up at; undefined for an expression of a projection (D67). */
export declare function baseFieldOf(model: Pick<Model, "entities">, entity: EntityModel, field: FieldModel): FieldModel | undefined;
/** A calculated element (D67), or the projection of one: read-only, computed by the SQL views. */
export declare function isCalculatedField(model: Pick<Model, "entities">, entity: EntityModel, field: FieldModel): boolean;
/** How an entity of a managed BO is saved: by the runtime, the runtime and save_modified, save_modified alone. */
export declare function savingOf(behavior: Pick<BehaviorModel, "saving">, entity: Pick<EntityBehaviorModel, "saving">): "managed" | "additional" | "unmanaged";
