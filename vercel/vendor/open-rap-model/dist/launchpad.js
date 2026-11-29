/**
 * The launchpad of applications (decision D37): the configuration `rapt launchpad` resolves from
 * a `launchpad.json` and the generated applications, read by the launchpad server of the runtime.
 * As the SAP Fiori launchpad: tiles in groups, shown to the users whose roles are assigned to
 * them (the business catalogs), navigation by intent (semantic object and action), dynamic tiles
 * whose number is an OData `$count`.
 */
/** Whether a user with these roles sees the tile (`*`: the development user with every role). */
export function tileVisible(tile, roles) {
    return tile.roles.length === 0 || roles.includes("*") || tile.roles.some((r) => roles.includes(r));
}
/** The environment variable giving the internal URL of an application: `APP_<ID>_URL`. */
export function appUrlVariable(id) {
    return `APP_${id.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_URL`;
}
/** Paths of the launchpad itself: a service path of an application may not start with them. */
export const LAUNCHPAD_RESERVED_PATHS = ["/ui", "/resources", "/apps", "/auth", "/launchpad", "/go", "/health"];
//# sourceMappingURL=launchpad.js.map