// Vercel Function: the whole application (OData V4, RAP runtime, OpenUI5 UI, MCP) behind one
// handler. The Fastify instance is created once per instance of the function and reused by the
// following requests; the schema is applied (idempotent) and the seed data are loaded on the
// first start of an empty database.
import { fileURLToPath } from "node:url";
import { start } from "@open-rap/runtime";

const dir = fileURLToPath(new URL("..", import.meta.url));

// Vercel gives the production domain; PUBLIC_URL (OIDC redirects, MCP metadata) defaults to it
const env = { ...process.env };
if (!env.PUBLIC_URL && env.VERCEL_PROJECT_PRODUCTION_URL) {
  env.PUBLIC_URL = `https://${env.VERCEL_PROJECT_PRODUCTION_URL}/`;
}
env.SEED ??= "auto";

let ready;
function server() {
  ready ??= start({ dir, env, listen: false }).catch((error) => {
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
    response.end(`The application could not start: ${error.message}`);
    return;
  }
  app.server.emit("request", request, response);
}
