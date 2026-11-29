/**
 * The OData client proxy of the behavior pools (decision D31): the kernel side of the clean-room
 * /iwbep/cl_cp_factory_remote and cl_web_odata_client_factory (service consumption model, SCM
 * and SCM2), for OData V2 and V4.
 *
 * The proxy reads the $metadata of the remote service once: entity sets, entity types, keys and
 * property types. The names of the ABAP code (internal names of a consumption model class such
 * as `TRAVEL_ID`, `gcs_entity_set-travel`, or the element names of an abstract entity) are matched
 * with the EDM names case-insensitively, underscores ignored (`TRAVEL_ID` ↔ `TravelID`). The
 * values are converted by EDM type and ABAP type, decimals as exact strings
 * (IEEE754Compatible for V4). Modifying requests fetch a CSRF token first, as SAP Gateway needs.
 */
import { type AbapData } from "./convert.js";
interface EdmProperty {
    name: string;
    type: string;
    nullable: boolean;
    scale?: number;
    /** Digits of the fractional seconds of a time stamp (0 when not given, OData V4). */
    precision?: number;
}
interface EdmEntityType {
    name: string;
    keys: string[];
    properties: EdmProperty[];
}
interface Metadata {
    sets: Map<string, EdmEntityType>;
}
/** Entity sets and entity types of an EDMX document (V2 or V4). */
export declare function parseMetadata(xml: string): Metadata;
export declare function installODataClient(kernel: AbapData): void;
export {};
