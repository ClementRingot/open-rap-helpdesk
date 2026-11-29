/**
 * The MCP server of the application (decision D47): the Model Context Protocol over HTTP
 * ("Streamable HTTP" transport, JSON responses) at `/mcp`. Each tool is an OData request run by the
 * service itself, as the user of the MCP request: authorizations, access controls, feature
 * control, validations and messages are those of the OData service.
 *
 * Authentication: a bearer token (OIDC), or the development user with AUTH_MODE=none. Browser
 * sessions (cookies) are not accepted: a web page could otherwise call the tools in the user's name.
 * In OIDC mode the server is an OAuth 2.0 protected resource (D113): its metadata (RFC 9728) name
 * the identity provider, and a 401 points to them, so that an MCP client (Claude, an IDE) finds
 * where to sign the user in.
 */
import type { FastifyInstance } from "fastify";
import type { McpToolModel, McpToolsModel } from "@open-rap/model";
import { type Authenticator, type AuthOptions } from "../auth/auth.js";
import type { User } from "../auth/user.js";
import type { ODataHandler, ODataRequest } from "../odata/handler.js";
export declare const MCP_PATH = "/mcp";
export interface McpOptions {
    tools: McpToolsModel;
    handler: ODataHandler;
    authenticator: Authenticator;
    /** The user with their unique ABAP name (D114); default: the user as authenticated. */
    resolveUser?: (user: User) => Promise<User>;
}
/** The OData request of a tool call. */
export declare function odataRequest(tool: McpToolModel, args: Record<string, unknown>): ODataRequest;
/** The path of the protected resource metadata of the MCP server (RFC 9728, path inserted after the well-known prefix). */
export declare const MCP_RESOURCE_METADATA_PATH = "/.well-known/oauth-protected-resource/mcp";
/** The protected resource metadata of the MCP server (D113), in OIDC mode with a public URL. */
export declare function mcpResourceMetadata(auth: AuthOptions, serverName: string): Record<string, unknown> | undefined;
export declare function registerMcp(app: FastifyInstance, options: McpOptions): void;
