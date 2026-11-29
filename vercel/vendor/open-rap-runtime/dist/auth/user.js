/** The authenticated user of a request. */
/** The preliminary ABAP name of an identifier, before the service gives it its unique name (D114). */
export function abapUserName(id) {
    return id.toUpperCase().slice(0, 12);
}
/**
 * The user of the development mode (AUTH_MODE=none). Without given roles (`*`) it has every
 * authorization, as a developer has SAP_ALL in a development system.
 */
export function developmentUser(id = "DEVELOPER", roles, attributes) {
    return { id, abapName: abapUserName(id), roles: roles ?? ["*"], authenticatedBy: "development", ...(attributes === undefined ? {} : { attributes }) };
}
//# sourceMappingURL=user.js.map