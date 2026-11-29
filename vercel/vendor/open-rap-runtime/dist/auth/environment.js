/**
 * The authentication of a generated application or launchpad, from its environment: the
 * development user (`AUTH_MODE=none`) or OIDC (bearer tokens, and browser sessions when
 * `OIDC_CLIENT_ID` is set). See server.ts for the variables.
 */
export function authFromEnvironment(env, publicUrl, attributeClaims) {
    if ((env["AUTH_MODE"] ?? "none") === "none") {
        const auth = { mode: "none" };
        if (env["DEV_USER"] !== undefined) {
            auth.user = env["DEV_USER"];
        }
        // the roles of the development user (default: all), its claims as JSON ({"agency":["070001"]})
        if (env["DEV_ROLES"] !== undefined) {
            auth.roles = env["DEV_ROLES"].split(",").map((r) => r.trim()).filter((r) => r !== "");
        }
        if (env["DEV_ATTRIBUTES"] !== undefined && env["DEV_ATTRIBUTES"] !== "") {
            const attributes = JSON.parse(env["DEV_ATTRIBUTES"]);
            auth.attributes = Object.fromEntries(Object.entries(attributes).map(([k, v]) => [k, (Array.isArray(v) ? v : [v]).map(String)]));
        }
        return auth;
    }
    const issuer = env["OIDC_ISSUER"];
    if (issuer === undefined) {
        throw new Error("AUTH_MODE=oidc needs OIDC_ISSUER");
    }
    const auth = { mode: "oidc", issuer, publicUrl };
    // the scopes the MCP clients ask for (D113), separated by spaces or commas
    const mcpScopes = (env["OIDC_MCP_SCOPES"] ?? "").split(/[\s,]+/).filter((s) => s !== "");
    if (mcpScopes.length > 0) {
        auth.mcpScopes = mcpScopes;
    }
    if (attributeClaims.length > 0) {
        auth.attributeClaims = attributeClaims;
    }
    const optional = [
        ["discoveryUrl", "OIDC_DISCOVERY_URL"],
        ["audience", "OIDC_AUDIENCE"],
        ["requiredRole", "OIDC_REQUIRED_ROLE"],
        ["rolesClaim", "OIDC_ROLES_CLAIM"],
        ["userClaim", "OIDC_USER_CLAIM"],
    ];
    for (const [key, name] of optional) {
        const value = env[name];
        if (value !== undefined && value !== "") {
            auth[key] = value;
        }
    }
    const clientId = env["OIDC_CLIENT_ID"];
    if (clientId !== undefined && clientId !== "") {
        const secret = env["SESSION_SECRET"];
        if (secret === undefined || secret.length < 32) {
            throw new Error("browser sessions (OIDC_CLIENT_ID) need SESSION_SECRET, 32 characters or more");
        }
        auth.session = { clientId, baseUrl: publicUrl, secret };
        const clientSecret = env["OIDC_CLIENT_SECRET"];
        if (clientSecret !== undefined && clientSecret !== "") {
            auth.session.clientSecret = clientSecret;
        }
    }
    return auth;
}
//# sourceMappingURL=environment.js.map