// Vercel Function: the whole application (OData V4, RAP runtime, OpenUI5 UI, MCP) behind one
// handler. The Fastify instance is created once per instance of the function and reused by the
// following requests; the schema is applied (idempotent) and the seed data are loaded on the
// first start of an empty database.
import { createRequire, Module } from "node:module";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("..", import.meta.url));

// @abaplint/runtime (CommonJS) loads temporal-polyfill, an ES module only, with require(): the
// runtime of Vercel refuses it (ERR_REQUIRE_ESM). The module is imported here as an ES module and
// put in the cache of CommonJS, where that require() finds it.
async function preloadTemporal() {
  const require = createRequire(import.meta.url);
  const id = require.resolve("temporal-polyfill");
  if (Module._cache[id] === undefined) {
    const exports = await import("temporal-polyfill");
    const cached = new Module(id);
    cached.filename = id;
    cached.loaded = true;
    cached.exports = exports;
    Module._cache[id] = cached;
  }
}

// Vercel gives the production domain; PUBLIC_URL (OIDC redirects, MCP metadata) defaults to it
const env = { ...process.env };
if (!env.PUBLIC_URL && env.VERCEL_PROJECT_PRODUCTION_URL) {
  env.PUBLIC_URL = `https://${env.VERCEL_PROJECT_PRODUCTION_URL}/`;
}
env.SEED ??= "auto";

let ready;
function server() {
  ready ??= (async () => {
    await preloadTemporal();
    // the runtime is imported after the preload: it loads @abaplint/runtime
    const { start } = await import("@open-rap/runtime");
    return start({ dir, env, listen: false });
  })().catch((error) => {
    ready = undefined; // try again on the next request
    throw error;
  });
  return ready;
}

export default async function handler(request, response) {
  let app;
  try {
    ({ app } = await server());
  } catch (error) {
    console.error(error);
    response.statusCode = 503;
    response.setHeader("content-type", "text/plain");
    response.end(`The application could not start (Node.js ${process.version}): ${error.message}`);
    return;
  }
  app.server.emit("request", request, response);
}
