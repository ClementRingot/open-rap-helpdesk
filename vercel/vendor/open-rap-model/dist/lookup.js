/** Case-insensitive lookups over the IR. */
export const same = (a, b) => a.toUpperCase() === b.toUpperCase();
export function findEntity(model, name) {
    return model.entities.find((e) => same(e.name, name));
}
export function getEntity(model, name) {
    const entity = findEntity(model, name);
    if (entity === undefined) {
        throw new Error(`Unknown entity ${name}`);
    }
    return entity;
}
export function findTable(model, name) {
    return model.tables.find((t) => same(t.name, name));
}
export function findField(entity, name) {
    return entity.fields.find((f) => same(f.name, name));
}
export function findAssociation(entity, name) {
    return entity.associations.find((a) => same(a.name, name));
}
export function keyFields(entity) {
    return entity.fields.filter((f) => f.key);
}
export function findEntitySet(model, name) {
    return model.service.entitySets.find((s) => s.name === name) ?? model.service.entitySets.find((s) => same(s.name, name));
}
export function entitySetOfEntity(model, entity) {
    return model.service.entitySets.find((s) => same(s.entity, entity));
}
/** The behavior of a CDS entity, in managed or projection BDEFs. */
export function findEntityBehavior(model, entityName) {
    for (const behavior of model.behaviors) {
        const index = behavior.entities.findIndex((e) => same(e.entity, entityName));
        if (index >= 0) {
            return { behavior, entity: behavior.entities[index], index: index + 1 };
        }
    }
    return undefined;
}
/** Resolves an alias or an entity name inside one BDEF. */
export function findEntityBehaviorInBdef(behavior, aliasOrEntity) {
    const index = behavior.entities.findIndex((e) => same(e.alias, aliasOrEntity) || same(e.entity, aliasOrEntity));
    if (index < 0) {
        return undefined;
    }
    return { behavior, entity: behavior.entities[index], index: index + 1 };
}
export function findBehavior(model, name) {
    return model.behaviors.find((b) => same(b.name, name));
}
/** The base (projected) entity of a projection, following the chain down to a view entity. */
export function baseEntityOf(model, entity) {
    let current = entity;
    const seen = new Set();
    while (current.kind === "projection" && current.source !== undefined) {
        if (seen.has(current.name.toUpperCase())) {
            break;
        }
        seen.add(current.name.toUpperCase());
        const next = findEntity(model, current.source);
        if (next === undefined) {
            break;
        }
        current = next;
    }
    return current;
}
/** The field of the base view entity a projection field ends up at; undefined for an expression of a projection (D67). */
export function baseFieldOf(model, entity, field) {
    let currentEntity = entity;
    let currentField = field;
    while (currentEntity.kind === "projection" && currentEntity.source !== undefined && currentField !== undefined) {
        if (currentField.expression !== undefined) {
            return undefined;
        }
        const next = findEntity(model, currentEntity.source);
        if (next === undefined) {
            return undefined;
        }
        currentField = findField(next, currentField.baseField ?? currentField.name);
        currentEntity = next;
    }
    return currentField;
}
/** A calculated element (D67), or the projection of one: read-only, computed by the SQL views. */
export function isCalculatedField(model, entity, field) {
    let currentEntity = entity;
    let currentField = field;
    for (let depth = 0; depth < 20 && currentEntity !== undefined && currentField !== undefined; depth++) {
        if (currentField.expression !== undefined) {
            return true;
        }
        if (currentEntity.kind !== "projection" || currentEntity.source === undefined) {
            return false;
        }
        const name = currentField.baseField ?? currentField.name;
        currentEntity = findEntity(model, currentEntity.source);
        currentField = currentEntity === undefined ? undefined : findField(currentEntity, name);
    }
    return false;
}
/** How an entity of a managed BO is saved: by the runtime, the runtime and save_modified, save_modified alone. */
export function savingOf(behavior, entity) {
    return (entity.saving ?? behavior.saving)?.kind ?? "managed";
}
//# sourceMappingURL=lookup.js.map