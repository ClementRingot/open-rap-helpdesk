/**
 * Transport-independent OData request handling, shared by the HTTP routes and the parts of a
 * $batch. Reads are served here; writes and operations are delegated to a write handler
 * (the managed RAP runtime).
 */
import { abapLanguage } from "../abap/bridge.js";
import { withParameters } from "./access.js";
import { isJsonBatch, parseBatch, parseJsonBatch, serializeBatch, serializeJsonBatch } from "./batch.js";
import { badRequest, methodNotAllowed, notFound, notImplemented, ODataError } from "./errors.js";
import { etagOf, JsonWriter, stringify } from "./json.js";
import { toJson } from "../values.js";
import { isHierarchical, parseQueryOptions, parseQueryString, parseResourcePath } from "./uri/parser.js";
export const JSON_TYPE = (ieee754) => `application/json;odata.metadata=minimal;IEEE754Compatible=${ieee754 ? "true" : "false"}`;
export function isIeee754(headers) {
    return /IEEE754Compatible=true/i.test(`${headers["accept"] ?? ""} ${headers["content-type"] ?? ""}`);
}
export function jsonResponse(status, body, ieee754, extra = {}) {
    return {
        status,
        headers: { "Content-Type": JSON_TYPE(ieee754), "OData-Version": "4.0", ...extra },
        body: typeof body === "string" ? body : stringify(body),
    };
}
/** Receives the unexpected errors (not ODataError): the application logs them. */
let internalErrorListener = (error) => {
    if (process.env["RAPT_DEBUG"] !== undefined) {
        console.error(error);
    }
};
export function onInternalError(listener) {
    internalErrorListener = listener;
}
export function errorResponse(error, ieee754) {
    if (!(error instanceof ODataError)) {
        internalErrorListener(error);
    }
    const odata = error instanceof ODataError ? error : new ODataError(500, "INTERNAL_ERROR", "Internal server error");
    return jsonResponse(odata.status, odata.toJSON(), ieee754, odata.headers);
}
/** Success, information and warning messages, for the `sap-messages` response header. */
export function sapMessagesHeader(messages) {
    if (messages.length === 0) {
        return {};
    }
    const numeric = { success: 1, info: 2, warning: 3, error: 4 };
    return {
        "sap-messages": JSON.stringify(messages.map((m) => ({ code: m.code, message: m.message, ...(m.target === undefined ? {} : { target: m.target }), numericSeverity: numeric[m.severity], transition: true }))),
    };
}
export class ODataHandler {
    service;
    read;
    metadata;
    writes;
    json;
    constructor(service, read, metadata, writes) {
        this.service = service;
        this.read = read;
        this.metadata = metadata;
        this.writes = writes;
        this.json = new JsonWriter(service, read);
    }
    parse(request, ctx) {
        let path = request.path;
        // $<Content-ID> references of a change set, or of a JSON batch (an id of letters and digits, D95)
        const reference = /^\$([A-Za-z0-9_.~-]+)(\/.*)?$/.exec(path);
        if (reference !== null) {
            const url = ctx.contentIds?.get(reference[1]);
            if (url === undefined) {
                throw badRequest(`Unknown Content-ID reference $${reference[1]}`);
            }
            path = `${url}${reference[2] ?? ""}`;
        }
        const segments = parseResourcePath(path, (name) => this.service.isEntitySet(name), this.service.namespace);
        const options = parseQueryOptions(parseQueryString(request.query));
        return { segments, options };
    }
    async handle(request, ctx) {
        try {
            const path = request.path.replace(/^\/+/, "");
            if (path === "" || path === "/") {
                if (request.method !== "GET" && request.method !== "HEAD") {
                    throw methodNotAllowed("The service document is read-only");
                }
                return this.serviceDocument(ctx);
            }
            if (path === "$metadata") {
                if (request.method !== "GET" && request.method !== "HEAD") {
                    throw methodNotAllowed("$metadata is read-only");
                }
                return { status: 200, headers: { "Content-Type": "application/xml", "OData-Version": "4.0" }, body: this.metadata };
            }
            if (path === "$batch") {
                if (request.method !== "POST") {
                    throw methodNotAllowed("$batch requires POST");
                }
                return await this.batch(request, ctx);
            }
            const target = this.parse({ ...request, path }, ctx);
            if (request.method === "GET" || request.method === "HEAD") {
                const last = target.segments[target.segments.length - 1];
                if (last?.kind === "operation") {
                    return await this.write(request, target, ctx);
                }
                return await this.get(target, ctx);
            }
            return await this.write(request, target, ctx);
        }
        catch (error) {
            return errorResponse(error, ctx.ieee754);
        }
    }
    async write(request, target, ctx) {
        if (this.writes === undefined) {
            throw notImplemented(`${request.method} requests`);
        }
        return this.writes.handle(request, target, ctx);
    }
    serviceDocument(ctx) {
        return jsonResponse(200, { "@odata.context": "$metadata", value: this.service.odata.entitySets.map((s) => ({ name: s.name, kind: "EntitySet", url: s.name })) }, ctx.ieee754);
    }
    /** Resolves the segments of a read to an entity set, an optional key and a navigation scope. */
    async resolve(segments) {
        const [first, ...rest] = segments;
        if (first === undefined || first.kind !== "entitySet") {
            throw badRequest("The resource path must start with an entity set");
        }
        let info = this.service.set(first.name);
        let key = first.key === undefined ? undefined : this.service.key(info, first.key);
        let scope = [];
        let single = key !== undefined;
        let count = false;
        let toOne = false;
        for (const segment of rest) {
            if (segment.kind === "count") {
                if (single) {
                    throw badRequest("$count applies to collections");
                }
                count = true;
                continue;
            }
            if (segment.kind !== "navigation") {
                throw notImplemented(`The resource path segment ${segment.kind}`);
            }
            if (!single || key === undefined) {
                throw badRequest(`${segment.name}: navigation needs a single entity`);
            }
            const navigation = await this.read.navigationScope(info, key, segment.name);
            if (navigation === undefined) {
                throw notFound(`${info.set.name}${this.service.keyPredicate(info, key)}`);
            }
            info = navigation.target;
            scope = navigation.scope;
            key = segment.key === undefined ? undefined : this.service.key(info, segment.key);
            single = !navigation.collection || key !== undefined;
            toOne = !navigation.collection && key === undefined;
            if (key !== undefined) {
                // the instance must be reached through the navigation: keep its scope
                scope = [...scope, ...this.read.keyConditions(info, key)];
            }
        }
        const result = { info, scope, single, count, toOne };
        if (key !== undefined) {
            result.key = key;
        }
        return result;
    }
    /**
     * A property of a single entity (`Travel(…)/Description`), or its raw value (`…/Description/$value`)
     * (D95); undefined when the path is not one.
     */
    async property(target, ctx) {
        let segments = target.segments;
        const raw = segments[segments.length - 1]?.kind === "value";
        if (raw)
            segments = segments.slice(0, -1);
        const last = segments[segments.length - 1];
        if (last?.kind !== "navigation" || last.key !== undefined || segments.length < 2) {
            if (raw)
                throw badRequest("$value applies to a property of an entity (media entities are not supported)");
            return undefined;
        }
        const owner = await this.resolve(segments.slice(0, -1));
        if (!owner.single || owner.count || !owner.info.properties.has(last.name) || owner.info.navigations.has(last.name)) {
            if (raw)
                throw badRequest(`$value: ${last.name} is not a property of a single entity`);
            return undefined;
        }
        const options = { select: [[last.name]] };
        const row = owner.key !== undefined && owner.scope.length === 0
            ? await this.read.readOne(owner.info, owner.key, options)
            : (await this.read.readCollection(owner.info, { ...options, top: 1 }, owner.scope, false)).rows[0];
        if (row === undefined) {
            throw notFound(`${owner.info.set.name}${owner.key === undefined ? "" : this.service.keyPredicate(owner.info, owner.key)}`);
        }
        const edm = this.service.property(owner.info, last.name).property.edm;
        const canonical = (row[last.name] ?? null);
        const value = toJson(edm, canonical, ctx.ieee754);
        // a null value: 204 No Content, for the property and for its raw value
        if (value === null) {
            return { status: 204, headers: { "OData-Version": "4.0" }, body: "" };
        }
        if (raw) {
            // the raw value: the text of a JSON string, the digits of a number (exact for a decimal)
            const text = typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? String(value) : String(toJson(edm, canonical, true));
            return { status: 200, headers: { "Content-Type": "text/plain;charset=utf-8", "OData-Version": "4.0" }, body: text };
        }
        const context = `$metadata#${owner.info.set.name}${owner.key === undefined ? "" : this.service.keyPredicate(owner.info, owner.key)}/${last.name}`;
        return jsonResponse(200, { "@odata.context": context, value }, ctx.ieee754);
    }
    async get(target, ctx) {
        // D107: a parameterized view is read as View(p=…)/Set, its parameters set on the transaction
        const first = target.segments[0];
        if (first?.kind === "entitySet" && this.service.isEntitySet(first.name) && this.service.set(first.name).set.parameters !== undefined) {
            const next = target.segments[1];
            if (next?.kind !== "navigation" || next.name !== "Set") {
                throw badRequest(`${first.name} has parameters: read ${first.name}(…)/Set`);
            }
            const settings = this.service.parameterSettings(this.service.set(first.name), first.key, { user: ctx.user.abapName, language: abapLanguage(ctx.language), date: new Date().toISOString().slice(0, 10) });
            const segments = [next.key === undefined ? { kind: "entitySet", name: first.name } : { kind: "entitySet", name: first.name, key: next.key }, ...target.segments.slice(2)];
            return withParameters(settings, () => this.getResults({ ...target, segments }, ctx));
        }
        // D107: a view reading a parameterized view with the values it gives
        if (first?.kind === "entitySet" && this.service.isEntitySet(first.name) && this.service.needsParameters(this.service.set(first.name))) {
            const settings = this.service.parameterSettings(this.service.set(first.name), undefined, { user: ctx.user.abapName, language: abapLanguage(ctx.language), date: new Date().toISOString().slice(0, 10) });
            return withParameters(settings, () => this.getResults(target, ctx));
        }
        return this.getResults(target, ctx);
    }
    async getResults(target, ctx) {
        const property = await this.property(target, ctx);
        if (property !== undefined) {
            return property;
        }
        const { info, key, scope, single, count, toOne } = await this.resolve(target.segments);
        if (count) {
            const n = await this.read.count(info, target.options, scope);
            return { status: 200, headers: { "Content-Type": "text/plain", "OData-Version": "4.0" }, body: String(n) };
        }
        if (single) {
            const row = key !== undefined && scope.length === 0
                ? await this.read.readOne(info, key, target.options)
                : (await this.read.readCollection(info, { ...target.options, top: 1 }, scope, false)).rows[0];
            if (row === undefined && toOne) {
                // a single-valued navigation without target (OData V4: 204 No Content)
                return { status: 204, headers: { "OData-Version": "4.0" }, body: "" };
            }
            if (row === undefined) {
                throw notFound(`${info.set.name}${key === undefined ? "" : this.service.keyPredicate(info, key)}`);
            }
            await this.writes?.enrich?.(info, [row], target.options, ctx);
            const body = { "@odata.context": this.json.contextUrl(info, target.options, true), ...this.json.entity(info, row, target.options, ctx) };
            const etag = etagOf(info, row);
            return jsonResponse(200, body, ctx.ieee754, etag === undefined ? {} : { ETag: etag });
        }
        if (target.options.apply?.some((s) => isHierarchical(s)) === true) {
            // D108: the recursive hierarchy, entities with their hierarchy properties
            const result = await this.read.readHierarchy(info, target.options, scope);
            await this.writes?.enrich?.(info, result.rows, target.options, ctx);
            const body = { "@odata.context": this.json.contextUrl(info, target.options, false) };
            if (result.count !== undefined) {
                body["@odata.count"] = result.count;
            }
            body["value"] = result.rows.map((row) => this.json.entity(info, row, target.options, ctx));
            return jsonResponse(200, body, ctx.ieee754);
        }
        if (target.options.apply !== undefined) {
            // data aggregation (D52): groups, not entities
            if (single) {
                throw badRequest("$apply applies to collections");
            }
            const aggregated = await this.read.readAggregated(info, target.options, scope);
            const groups = aggregated.rows.map((row) => {
                const item = {};
                for (const name of aggregated.properties) {
                    item[name] = toJson(this.service.property(info, name).property.edm, (row[name] ?? null), ctx.ieee754);
                }
                for (const name of aggregated.aliases) {
                    item[name] = row[name] ?? 0;
                }
                return item;
            });
            const body = { "@odata.context": `$metadata#${info.set.name}(${[...aggregated.properties, ...aggregated.aliases].join(",")})` };
            if (aggregated.count !== undefined) {
                body["@odata.count"] = aggregated.count;
            }
            body["value"] = groups;
            return jsonResponse(200, body, ctx.ieee754);
        }
        const result = await this.read.readCollection(info, target.options, scope);
        await this.writes?.enrich?.(info, result.rows, target.options, ctx);
        const body = { "@odata.context": this.json.contextUrl(info, target.options, false) };
        if (result.count !== undefined) {
            body["@odata.count"] = result.count;
        }
        body["value"] = result.rows.map((row) => this.json.entity(info, row, target.options, ctx));
        return jsonResponse(200, body, ctx.ieee754);
    }
    // -------------------------------------------------------------------------------------------
    // $batch
    toRequest(part, servicePath) {
        let url = part.url;
        if (/^https?:\/\//i.test(url)) {
            const parsed = new URL(url);
            url = `${parsed.pathname}${parsed.search}`;
        }
        if (url.startsWith(servicePath)) {
            url = url.slice(servicePath.length);
        }
        else if (url.startsWith("/")) {
            const trimmed = servicePath.replace(/\/$/, "");
            url = url.startsWith(trimmed) ? url.slice(trimmed.length) : url;
        }
        const question = url.indexOf("?");
        const request = {
            method: part.method,
            path: (question < 0 ? url : url.slice(0, question)).replace(/^\/+/, ""),
            query: question < 0 ? "" : url.slice(question + 1),
            headers: part.headers,
            body: part.body,
        };
        if (part.contentId !== undefined) {
            request.contentId = part.contentId;
        }
        return request;
    }
    servicePath = "/";
    setServicePath(path) {
        this.servicePath = path;
        this.writes?.setServicePath?.(path);
    }
    async batch(request, ctx) {
        let items;
        const json = isJsonBatch(request.headers["content-type"]);
        try {
            items = json ? parseJsonBatch(request.body ?? "") : parseBatch(request.body ?? "", request.headers["content-type"]);
        }
        catch (error) {
            return errorResponse(error, ctx.ieee754);
        }
        // D95: the ids of a JSON batch are Content-IDs for every later request, not only in a change set
        if (json)
            ctx = { ...ctx, contentIds: ctx.contentIds ?? new Map() };
        const responses = [];
        for (const item of items) {
            if (item.kind === "request") {
                const part = this.toRequest(item.request, this.servicePath);
                const partCtx = { ...ctx, ieee754: isIeee754(part.headers) };
                const response = await this.handle(part, partCtx);
                responses.push({ kind: "response", response: toPart(response, item.request.contentId) });
                continue;
            }
            if (this.writes === undefined) {
                responses.push({ kind: "response", response: toPart(errorResponse(notImplemented("Change sets"), ctx.ieee754), undefined) });
                continue;
            }
            const result = await this.writes.changeset(async (changesetCtx) => {
                const parts = [];
                for (const r of item.requests) {
                    const part = this.toRequest(r, this.servicePath);
                    if (part.method === "GET") {
                        throw new ChangesetFailure(errorResponse(badRequest("A change set cannot contain GET requests"), ctx.ieee754));
                    }
                    const response = await this.handle(part, { ...changesetCtx, ieee754: isIeee754(part.headers) });
                    if (response.status >= 400) {
                        throw new ChangesetFailure(response);
                    }
                    parts.push(r.contentId === undefined ? { response } : { response, contentId: r.contentId });
                }
                return parts;
            }, ctx);
            if (Array.isArray(result)) {
                responses.push({ kind: "changeset", responses: result });
            }
            else {
                responses.push({ kind: "response", response: toPart(result, undefined) });
            }
        }
        const { contentType, body } = json ? serializeJsonBatch(items.map((item, i) => ({ item, result: responses[i] }))) : serializeBatch(responses);
        return { status: 200, headers: { "Content-Type": contentType, "OData-Version": json ? "4.01" : "4.0" }, body };
    }
}
/** A request of a change set failed: the whole change set is answered by its error. */
export class ChangesetFailure extends Error {
    response;
    constructor(response) {
        super("change set failed");
        this.response = response;
    }
}
export function toPart(response, contentId) {
    const part = { status: response.status, headers: response.headers };
    if (response.body !== undefined) {
        part.body = response.body;
    }
    if (contentId !== undefined) {
        part.contentId = contentId;
    }
    return part;
}
//# sourceMappingURL=handler.js.map