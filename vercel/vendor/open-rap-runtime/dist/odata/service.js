/** Runtime view of the OData service: the shared derivation of the model plus fast lookups. */
import { buildODataService, edmTypeOf, findEntity, } from "@open-rap/model";
import { literalToCanonical } from "../values.js";
import { badRequest, notFound } from "./errors.js";
export class ServiceRuntime {
    model;
    odata;
    bySet = new Map();
    byType = new Map();
    constructor(model) {
        this.model = model;
        this.odata = buildODataService(model);
        for (const set of this.odata.entitySets) {
            const type = this.odata.entityTypes.find((t) => t.name === set.entityType);
            const entity = findEntity(model, set.entity);
            // custom entities have no SQL view: their query class reads them (D43)
            if (type === undefined || entity === undefined || (entity.sqlView === undefined && entity.kind !== "custom")) {
                continue;
            }
            const properties = new Map();
            for (const property of type.properties) {
                const field = entity.fields.find((f) => f.name === property.field);
                if (field !== undefined) {
                    properties.set(property.name, { property, field });
                }
            }
            const info = {
                type,
                set,
                entity,
                // draft (D54): the view of the active instances and the drafts
                view: entity.draft !== undefined && !("admin" in entity.draft) ? entity.draft.view : (entity.sqlView ?? ""),
                properties,
                navigations: new Map(type.navigations.map((n) => [n.name, n])),
            };
            this.bySet.set(set.name, info);
            this.byType.set(type.name, info);
        }
    }
    get namespace() {
        return this.odata.namespace;
    }
    isEntitySet(name) {
        return this.bySet.has(name);
    }
    set(name) {
        const info = this.bySet.get(name);
        if (info === undefined) {
            throw notFound(`Entity set ${name}`);
        }
        return info;
    }
    type(name) {
        const info = this.byType.get(name);
        if (info === undefined) {
            throw new Error(`unknown entity type ${name}`);
        }
        return info;
    }
    sets() {
        return [...this.bySet.values()];
    }
    navigationTarget(info, navigation) {
        const nav = info.navigations.get(navigation);
        if (nav === undefined) {
            throw badRequest(`${info.type.name} has no navigation property ${navigation}`);
        }
        return { navigation: nav, target: this.set(nav.targetSet) };
    }
    operation(info, name, collectionBound) {
        const operation = this.odata.operations.find((o) => o.boundType === info.type.name && o.name === name && o.collectionBound === collectionBound);
        if (operation === undefined) {
            throw badRequest(`${info.type.name}${collectionBound ? " collection" : ""} has no bound operation ${name}`);
        }
        return operation;
    }
    property(info, name) {
        const p = info.properties.get(name);
        if (p === undefined) {
            throw badRequest(`${info.type.name} has no property ${name}`, name);
        }
        return p;
    }
    edm(info, name) {
        return this.property(info, name).property.edm;
    }
    /** Canonical key values of a key predicate. */
    key(info, predicate) {
        const keys = info.type.keys;
        const key = {};
        if (predicate.kind === "single") {
            if (keys.length !== 1) {
                throw badRequest(`${info.type.name} has ${keys.length} key properties: use Name=value pairs`);
            }
            const name = keys[0];
            key[name] = this.literal(info, name, predicate.value);
            return key;
        }
        for (const { name, value } of predicate.values) {
            if (!keys.includes(name)) {
                throw badRequest(`${name} is not a key property of ${info.type.name}`);
            }
            key[name] = this.literal(info, name, value);
        }
        if (keys.some((k) => !(k in key))) {
            throw badRequest(`The key predicate of ${info.type.name} must give ${keys.join(", ")}`);
        }
        return key;
    }
    /** D107: whether a view reads, through its data sources, a parameterized view. */
    needsParameters(info) {
        let entity = info.entity;
        for (let depth = 0; entity !== undefined && depth < 20; depth++) {
            if ((entity.parameters?.length ?? 0) > 0)
                return true;
            entity = entity.source === undefined ? undefined : findEntity(this.model, entity.source);
        }
        return false;
    }
    /**
     * D107: the settings of the transaction a read of a parameterized view needs: the values of its
     * parameters (from the key predicate of `View(p=…)/Set`, or the session for a system field), then
     * those the view passes to its parameterized data sources.
     */
    parameterSettings(info, predicate, session) {
        const given = new Map();
        const properties = info.set.parameters?.properties ?? [];
        const pairs = predicate === undefined ? [] : predicate.kind === "single" ? [{ name: properties[0]?.name ?? "", value: predicate.value }] : predicate.values;
        for (const { name, value } of pairs) {
            const property = properties.find((p) => p.name === name);
            const parameter = info.entity.parameters?.find((p) => p.name === name);
            if (property === undefined || parameter === undefined) {
                throw badRequest(`${name} is not a parameter of ${info.set.name}`);
            }
            if (value.kind !== "literal") {
                throw badRequest(`The parameter ${name} must be a literal`);
            }
            given.set(name, literalToCanonical(parameter.type, property.edm, value.literal, name));
        }
        const settings = [];
        const system = (field) => field === "system_date" ? session.date : field === "user" ? session.user : field === "system_language" ? session.language : field === "client" ? "100" : undefined;
        const visit = (entity, values, depth) => {
            for (const parameter of entity.parameters ?? []) {
                const value = values.get(parameter.name) ?? system(parameter.systemField);
                if (value === undefined || value === null) {
                    throw badRequest(`The parameter ${parameter.name} of ${entity.name} is needed: ${info.set.name}(${parameter.name}=…)/Set`);
                }
                settings.push([`rapt.p_${entity.name.toLowerCase().replace(/[^a-z0-9_]/g, "_")}__${parameter.name.toLowerCase()}`, String(value)]);
            }
            const source = entity.source === undefined ? undefined : findEntity(this.model, entity.source);
            if (source !== undefined && depth < 20) {
                const next = new Map();
                for (const { name, value } of entity.sourceParameters ?? []) {
                    const v = value.kind === "literal" ? value.value : value.kind === "parameter" ? values.get(value.name) ?? system(entity.parameters?.find((p) => p.name === value.name)?.systemField) : value.kind === "session" ? system(value.variable) : undefined;
                    if (v !== undefined && v !== null)
                        next.set(name, typeof v === "number" ? v : String(v));
                }
                visit(source, next, depth + 1);
            }
        };
        visit(info.entity, given, 0);
        return settings;
    }
    literal(info, name, value) {
        if (value.kind !== "literal") {
            throw badRequest(`The key ${name} must be a literal`);
        }
        const { property, field } = this.property(info, name);
        const canonical = literalToCanonical(field.type, property.edm, value.literal, name);
        if (canonical === null) {
            throw badRequest(`The key ${name} cannot be null`);
        }
        return canonical;
    }
    /** `Travel(3f25…)` or `Travel(A='x',B=1)`: the canonical URL of an instance, relative to the service root. */
    keyPredicate(info, key) {
        const format = (name) => {
            const value = key[name];
            const edm = this.edm(info, name);
            if (value === null || value === undefined) {
                return "null";
            }
            switch (edm.type) {
                case "Edm.String":
                    return `'${encodeURIComponent(String(value).replace(/'/g, "''"))}'`;
                case "Edm.DateTimeOffset":
                    return encodeURIComponent(String(value));
                default:
                    return String(value);
            }
        };
        const keys = info.type.keys;
        return keys.length === 1 ? `(${format(keys[0])})` : `(${keys.map((k) => `${k}=${format(k)}`).join(",")})`;
    }
    edmOfField(field) {
        return edmTypeOf(field.type);
    }
}
//# sourceMappingURL=service.js.map