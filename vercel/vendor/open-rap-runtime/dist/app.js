/** The Fastify application of a generated service. */
import Fastify, {} from "fastify";
import { registerMcp } from "./mcp/server.js";
import { AuthenticationError, Authenticator } from "./auth/auth.js";
import { DevOAuthServer } from "./auth/dev-oauth.js";
import { OidcSessions } from "./auth/session.js";
import { Authorizations } from "./auth/authorizations.js";
import { AccessControls, withReader } from "./odata/access.js";
import { CsrfTokens } from "./odata/csrf.js";
import { errorResponse, isIeee754, ODataHandler } from "./odata/handler.js";
import { CustomQueries } from "./odata/custom.js";
import { ReadEngine } from "./odata/read.js";
import { ServiceRuntime } from "./odata/service.js";
import { ODataError } from "./odata/errors.js";
import { RapWriteHandler } from "./odata/write.js";
import { registerUi } from "./ui/plugin.js";
import { UiVariants, VariantError } from "./ui/variants.js";
import { BUSINESS_USER_TABLE, BusinessUsers } from "./auth/business-users.js";
import { AbapUsers } from "./auth/abap-users.js";
/** Fastify keeps headers lower case; multi-valued ones are joined. */
function headersOf(request) {
    const headers = {};
    for (const [name, value] of Object.entries(request.headers)) {
        headers[name.toLowerCase()] = Array.isArray(value) ? value.join(", ") : value;
    }
    return headers;
}
function send(reply, response) {
    reply.status(response.status);
    for (const [name, value] of Object.entries(response.headers)) {
        reply.header(name, value);
    }
    // a Buffer keeps the Content-Type as written (Fastify rewrites JSON media types of strings)
    return reply.send(Buffer.from(response.body ?? "", "utf8"));
}
export async function createApp(options) {
    const app = Fastify({ logger: options.logger ?? false, bodyLimit: 20 * 1024 * 1024, return503OnClosing: true });
    const service = new ServiceRuntime(options.model);
    const authorizations = options.authorizations ?? options.rap?.authorizations ?? new Authorizations(options.model.authorizations);
    // the access controls (DCL) of the reads, for the user of each request (D35)
    const read = new ReadEngine(service, () => options.db, new AccessControls(options.model.accessControls, authorizations));
    if (options.rap !== undefined && options.model.entities.some((e) => e.kind === "custom")) {
        read.queries = new CustomQueries(service, () => options.db, options.rap);
    }
    const writes = options.writes?.(service, read, options.db) ?? (options.rap === undefined ? undefined : new RapWriteHandler(service, read, options.db, options.rap));
    const handler = new ODataHandler(service, read, options.metadata, writes);
    const servicePath = options.model.service.path;
    handler.setServicePath(servicePath);
    const authenticator = new Authenticator(options.auth ?? { mode: "none" });
    if (options.devOAuth !== undefined && options.devOAuth !== false && (options.auth === undefined || options.auth.mode === "none")) {
        const server = await DevOAuthServer.create(Array.isArray(options.devOAuth) ? options.devOAuth : undefined);
        server.register(app);
        authenticator.devOAuth = server;
    }
    const csrf = new CsrfTokens(options.csrfSecret);
    const auth = options.auth;
    const variants = new UiVariants(() => options.db);
    // I_BusinessUserBasic (D44): the users who used the application
    const businessUsers = options.model.tables.some((t) => t.name === BUSINESS_USER_TABLE) ? new BusinessUsers(() => options.db) : undefined;
    const abapUsers = new AbapUsers(() => options.db);
    const sessions = auth?.mode === "oidc" && auth.session !== undefined ? new OidcSessions(authenticator, { ...auth, session: auth.session }) : undefined;
    // bodies are read as text: the OData layer parses JSON (decimals as strings) and multipart
    app.removeAllContentTypeParsers();
    app.addContentTypeParser("*", { parseAs: "string" }, (_request, body, done) => done(null, body));
    app.decorateRequest("user", undefined);
    app.addHook("onRequest", async (request, reply) => {
        if (sessions !== undefined && (request.url === "/" || request.url.startsWith("/ui")) && request.headers.authorization === undefined) {
            // the UI needs a session: log in first
            let user;
            try {
                user = sessions.user(request);
            }
            catch (error) {
                // a session without the role the application requires (opened by a launchpad, D37)
                return reply.status(error instanceof AuthenticationError ? error.status : 401).type("text/plain").send(error.message);
            }
            if (user === undefined) {
                return reply.redirect(sessions.loginUrl(request.url === "/" ? "/ui/index.html" : request.url));
            }
            return;
        }
        if (!request.url.startsWith(servicePath.replace(/\/$/, ""))) {
            return;
        }
        let user;
        try {
            user = request.user ?? (request.headers.authorization === undefined ? sessions?.user(request) : undefined) ?? (await authenticator.fromAuthorization(request.headers.authorization));
            if (user === undefined) {
                throw new AuthenticationError("authentication required");
            }
        }
        catch (error) {
            const status = error instanceof AuthenticationError ? error.status : 401;
            const odata = new ODataError(status, status === 403 ? "FORBIDDEN" : "UNAUTHORIZED", error.message, undefined, [], status === 401 ? { "WWW-Authenticate": 'Bearer realm="open-rap-runtime"' } : {});
            await send(reply, errorResponse(odata, false));
            return;
        }
        // the ABAP name of the user, unique (D114): sy-uname, CreatedBy, aspect user
        request.user = await abapUsers.resolve(user);
        businessUsers?.record(request.user);
    });
    const serve = async (request, reply) => {
        const user = request.user;
        const headers = headersOf(request);
        const url = request.url;
        const relative = url.startsWith(servicePath) ? url.slice(servicePath.length) : url === servicePath.replace(/\/$/, "") ? "" : url.slice(servicePath.length - 1);
        const question = relative.indexOf("?");
        const odataRequest = {
            method: request.method,
            path: question < 0 ? relative : relative.slice(0, question),
            query: question < 0 ? "" : relative.slice(question + 1),
            headers,
        };
        if (typeof request.body === "string") {
            odataRequest.body = request.body;
        }
        const ieee754 = isIeee754(headers);
        const extra = {};
        if ((headers["x-csrf-token"] ?? "").toLowerCase() === "fetch") {
            extra["X-CSRF-Token"] = csrf.token(user, user.session);
        }
        if (csrf.required(user, request.method) && !csrf.valid(user, headers["x-csrf-token"], user.session)) {
            const failure = errorResponse(new ODataError(403, "CSRF_TOKEN_REQUIRED", "CSRF token validation failed", undefined, [], { "X-CSRF-Token": "Required" }), ieee754);
            return send(reply, failure);
        }
        const ctx = { user, ieee754, language: (headers["accept-language"] ?? "en").split(",")[0]?.trim() ?? "en" };
        if (request.method === "HEAD") {
            return send(reply, { status: 200, headers: { "OData-Version": "4.0", ...extra } });
        }
        if (odataRequest.path === "$permissions" && request.method === "GET") {
            // the operations of the entity sets the user may perform (creation), for the UI (D36)
            const permissions = { ...(writes instanceof RapWriteHandler ? await withReader(user, () => writes.permissions(ctx)) : {}), $user: user.abapName };
            return send(reply, { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra }, body: JSON.stringify(permissions) });
        }
        if (odataRequest.path === "$variants" && (request.method === "GET" || request.method === "PUT")) {
            // the views of the list reports of the user (filters, columns, sort order)
            const page = new URLSearchParams(odataRequest.query).get("page") ?? "";
            const json = { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra };
            if (page === "" || page.length > 200) {
                return send(reply, { status: 400, headers: json, body: JSON.stringify({ error: "the page parameter is required" }) });
            }
            try {
                if (request.method === "GET") {
                    return send(reply, { status: 200, headers: json, body: JSON.stringify(await variants.read(user.id, page)) });
                }
                await variants.write(user.id, page, odataRequest.body ?? "");
                return send(reply, { status: 204, headers: extra });
            }
            catch (error) {
                if (error instanceof VariantError) {
                    return send(reply, { status: 400, headers: json, body: JSON.stringify({ error: error.message }) });
                }
                throw error;
            }
        }
        const response = await withReader(user, () => handler.handle(odataRequest, ctx), ctx.language);
        response.headers = { ...response.headers, ...extra };
        return send(reply, response);
    };
    const root = servicePath.replace(/\/$/, "");
    app.route({ method: ["GET", "HEAD", "POST", "PATCH", "PUT", "DELETE"], url: root, handler: serve });
    app.route({ method: ["GET", "HEAD", "POST", "PATCH", "PUT", "DELETE"], url: `${root}/*`, handler: serve });
    app.get("/health", async () => ({ status: "ok" }));
    if (options.mcp !== undefined) {
        registerMcp(app, { tools: options.mcp, handler, authenticator, resolveUser: (user) => abapUsers.resolve(user) });
    }
    sessions?.register(app);
    if (options.ui !== undefined) {
        await registerUi(app, options.ui);
    }
    await options.extend?.(app, { service, handler, authenticator, csrf });
    return app;
}
//# sourceMappingURL=app.js.map