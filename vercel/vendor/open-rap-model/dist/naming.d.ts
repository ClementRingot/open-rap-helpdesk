/**
 * Naming conventions shared by the compiler (which generates the artifacts) and the runtime
 * (which addresses them).
 */
/** FNV-1a hash, 8 hex characters: stable short names for long or namespaced identifiers. */
export declare function shortHash(value: string): string;
/** Name of the generated ABAP interface holding the derived types of a BDEF. */
export declare function derivedTypesInterfaceName(bdefName: string): string;
/**
 * Names of the derived types inside the generated interface. Entities, associations and actions
 * are numbered from 1 in BDEF order, which keeps every name within the 30 characters of ABAP.
 */
export declare const derivedType: {
    readonly key: (e: number) => string;
    readonly pky: (e: number) => string;
    readonly tky: (e: number) => string;
    readonly data: (e: number) => string;
    readonly control: (e: number) => string;
    readonly element: (e: number) => string;
    readonly fieldControl: (e: number) => string;
    readonly path: (e: number) => string;
    readonly create: (e: number) => string;
    readonly createRow: (e: number) => string;
    readonly update: (e: number) => string;
    readonly updateRow: (e: number) => string;
    readonly delete: (e: number) => string;
    readonly change: (e: number) => string;
    readonly changeRow: (e: number) => string;
    readonly readImport: (e: number) => string;
    readonly readResult: (e: number) => string;
    readonly readResultRow: (e: number) => string;
    readonly keys: (e: number) => string;
    readonly lock: (e: number) => string;
    readonly assocCreate: (e: number, b: number) => string;
    readonly assocTarget: (e: number, b: number) => string;
    readonly assocReadImport: (e: number, b: number) => string;
    readonly assocReadResult: (e: number, b: number) => string;
    readonly assocLink: (e: number, b: number) => string;
    readonly actionImport: (e: number, a: number) => string;
    readonly actionResult: (e: number, a: number) => string;
    readonly actionParam: (e: number, a: number) => string;
    readonly globalAuthRequest: (e: number) => string;
    readonly globalAuthResult: (e: number) => string;
    readonly instanceAuthRequest: (e: number) => string;
    readonly instanceAuthResult: (e: number) => string;
    readonly globalFeaturesRequest: (e: number) => string;
    readonly globalFeaturesResult: (e: number) => string;
    readonly instanceFeaturesRequest: (e: number) => string;
    readonly instanceFeaturesResult: (e: number) => string;
    readonly numbering: (e: number) => string;
    readonly failedRows: (e: number) => string;
    readonly reportedRows: (e: number) => string;
    readonly mappedRows: (e: number) => string;
    readonly failedEarly: "ts_failed_early";
    readonly failedLate: "ts_failed_late";
    readonly reportedEarly: "ts_reported_early";
    readonly reportedLate: "ts_reported_late";
    readonly mappedEarly: "ts_mapped_early";
    readonly mappedLate: "ts_mapped_late";
    readonly requestChange: "ts_request_change";
    readonly requestDelete: "ts_request_delete";
};
/** ABAP component name of a CDS element or alias: ABAP is case-insensitive, the runtime uses lower case. */
export declare function abapName(name: string): string;
/** SQL name (lower case) of a dictionary table or CDS entity. */
export declare function sqlName(name: string): string;
/**
 * Schema of the views that give the ABAP SQL of the behavior pools the tables and CDS entities with
 * their values in ABAP form (decision D26): dates `YYYYMMDD`, UUIDs as 32 hexadecimal digits,
 * booleans `X`, time stamps as packed numbers.
 */
export declare const ABAP_SQL_SCHEMA = "rapt_abap";
/** Default service path, the one of an OData V4 RAP service binding. */
export declare function defaultServicePath(binding: string, serviceDefinition: string, version: string): string;
/** Namespace of the OData schema of a RAP service: com.sap.gateway.srvd.<srvd>.v<version>. */
export declare function serviceNamespace(serviceDefinition: string, version: string): string;
/**
 * The environment variables of a destination of the behavior pools (D31), without their
 * `DESTINATION_` prefix and `_URL` suffix: the name of create_by_cloud_destination, or the
 * communication scenario of create_by_comm_arrangement (`SCENARIO.SERVICE`: the service first,
 * then the scenario), in upper case, other characters than letters and digits as `_`.
 */
export declare function destinationKeys(name: string): string[];
/** The claims of the token that the values of the roles read: `{claim:agency}` → agency (D34). */
export declare function authorizationClaims(authorizations: {
    roles: Array<{
        authorizations: Array<{
            fields: Record<string, Array<string | {
                from: string;
                to: string;
            }>>;
        }>;
    }>;
} | undefined): string[];
