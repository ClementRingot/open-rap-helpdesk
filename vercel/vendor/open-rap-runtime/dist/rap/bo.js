/**
 * The business objects of the model as the managed runtime sees them: for each entity of a
 * managed BDEF, its persistent table, keys, parent, lock and authorization masters, ETag and
 * administrative fields.
 */
import { derivedTypesInterfaceName, findEntity, findTable, same, savingOf, } from "@open-rap/model";
export class BoModel {
    model;
    entities = [];
    byName = new Map();
    constructor(model) {
        this.model = model;
        for (const bdef of model.behaviors.filter((b) => b.implementationType === "managed")) {
            bdef.entities.forEach((behavior, i) => {
                const entity = findEntity(model, behavior.entity);
                const saving = savingOf(bdef, behavior);
                const persistent = behavior.persistentTable === undefined ? undefined : findTable(model, behavior.persistentTable);
                const mappingTable = persistent ?? (behavior.mapping === undefined ? undefined : findTable(model, behavior.mapping.table));
                if (entity === undefined) {
                    return;
                }
                const columnsOf = (table) => {
                    const columns = new Map();
                    for (const field of entity.fields) {
                        if (field.expression !== undefined) {
                            continue; // a calculated element (D67) is computed by the view
                        }
                        const mapped = Object.entries(behavior.mapping?.fields ?? {}).find(([f]) => same(f, field.name))?.[1];
                        const column = (mapped ?? field.column ?? field.name).toLowerCase();
                        if (table.columns.some((c) => c.name === column)) {
                            columns.set(field.name, column);
                        }
                    }
                    return columns;
                };
                let table;
                let columns;
                if (persistent !== undefined && saving !== "unmanaged") {
                    table = persistent;
                    columns = columnsOf(persistent);
                }
                else if (saving === "unmanaged" && (entity.sqlView !== undefined || entity.kind === "custom")) {
                    // no persistent table: the instances are read through the CDS view, or the query class of a custom entity (D43)
                    table = { name: entity.sqlView ?? "", columns: entity.fields.map((f) => ({ name: f.name, type: f.type, key: f.key, notNull: false, client: false })) };
                    columns = new Map(entity.fields.map((f) => [f.name, f.name]));
                }
                else {
                    return;
                }
                const admin = {};
                for (const field of entity.fields) {
                    if (field.semantics !== undefined) {
                        admin[field.semantics] = field.name;
                    }
                }
                const bo = {
                    bdef,
                    behavior,
                    entity,
                    index: i + 1,
                    iface: derivedTypesInterfaceName(bdef.name),
                    table,
                    columns,
                    saving,
                    ...(mappingTable === undefined ? {} : { mapped: { table: mappingTable, columns: columnsOf(mappingTable) } }),
                    keys: entity.fields.filter((f) => f.key),
                    fields: entity.fields,
                    associations: [],
                    compositions: [],
                    admin,
                    ...(behavior.etag?.kind === "master" ? { etagField: fieldName(entity, behavior.etag.field) } : {}),
                };
                this.entities.push(bo);
                this.byName.set(entity.name.toUpperCase(), bo);
            });
        }
        for (const bo of this.entities) {
            for (const association of bo.entity.associations) {
                const target = this.find(association.target);
                if (target === undefined || target.bdef !== bo.bdef) {
                    continue;
                }
                const resolved = {
                    name: association.name,
                    index: bo.associations.length + 1,
                    kind: association.kind,
                    target,
                    on: association.on,
                    collection: association.cardinality.max === "*" || association.cardinality.max > 1,
                };
                const behavior = bo.behavior.associations.find((a) => same(a.name, association.name));
                if (behavior !== undefined) {
                    resolved.behavior = behavior;
                }
                bo.associations.push(resolved);
                if (association.kind === "toParent") {
                    bo.parent = resolved;
                }
                else if (association.kind === "composition") {
                    bo.compositions.push(resolved);
                }
            }
        }
    }
    find(entity) {
        return this.byName.get(entity.toUpperCase());
    }
    get(entity) {
        const found = this.find(entity);
        if (found === undefined) {
            throw new Error(`no managed behavior for ${entity}`);
        }
        return found;
    }
    /** An entity of a BDEF by alias or entity name. */
    inBdef(bdef, name) {
        return this.entities.find((e) => same(e.bdef.name, bdef) && (same(e.behavior.alias, name) || same(e.entity.name, name)));
    }
    association(bo, name) {
        return bo.associations.find((a) => same(a.name, name.replace(/^\\/, "")));
    }
    root(bo) {
        let current = bo;
        const seen = new Set();
        while (current.parent !== undefined && !seen.has(current)) {
            seen.add(current);
            current = current.parent.target;
        }
        return current;
    }
    /** The entity whose lock covers `bo` (`lock dependent by` up to a `lock master`). */
    lockMaster(bo) {
        return this.master(bo, (b) => b.behavior.lock);
    }
    /** The entity whose authorization handlers check `bo`. */
    authorizationMaster(bo) {
        return this.master(bo, (b) => b.behavior.authorization);
    }
    /** The entity whose ETag field covers `bo`. */
    etagMaster(bo) {
        return this.master(bo, (b) => b.behavior.etag);
    }
    master(bo, of) {
        let current = bo;
        for (let depth = 0; depth < 20; depth++) {
            const spec = of(current);
            if (spec === undefined || spec.kind === "master") {
                return current;
            }
            const association = this.association(current, spec.by);
            if (association === undefined) {
                return this.root(current);
            }
            current = association.target;
        }
        return current;
    }
    characteristics(bo, field) {
        const own = Object.entries(bo.behavior.fieldCharacteristics).find(([f]) => same(f, field))?.[1] ?? [];
        return this.field(bo, field)?.expression !== undefined && !own.includes("readonly") ? [...own, "readonly"] : own;
    }
    field(bo, name) {
        return bo.fields.find((f) => same(f.name, name));
    }
}
function fieldName(entity, name) {
    return entity.fields.find((f) => same(f.name, name))?.name ?? name;
}
/** Canonical key string of an instance (its key values in key order). */
/** The entity whose BDEF mapping (or persistent table) is the table `name`. */
export function entityOfTable(model, name) {
    return model.entities.find((e) => e.mapped !== undefined && same(e.mapped.table.name, name));
}
export function keyString(bo, row) {
    return JSON.stringify(bo.keys.map((k) => row[k.name] ?? null));
}
export function keyOf(bo, row) {
    const key = {};
    for (const k of bo.keys) {
        key[k.name] = row[k.name] ?? null;
    }
    return key;
}
//# sourceMappingURL=bo.js.map