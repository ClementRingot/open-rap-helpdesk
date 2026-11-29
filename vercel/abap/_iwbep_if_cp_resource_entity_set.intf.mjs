class $iwbep$if_cp_resource_entity_set {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_RESOURCE_ENTITY_SET';
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_REQUEST_FOR_READ": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}},
  "CREATE_REQUEST_FOR_CREATE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_CREATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_CREATE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}},
  "NAVIGATE_WITH_KEY": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_RESOURCE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESOURCE_ENTITY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESOURCE_ENTITY"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IS_KEY_VALUES": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}}}};
}
abap.Classes['/IWBEP/IF_CP_RESOURCE_ENTITY_SET'] = $iwbep$if_cp_resource_entity_set;
export {$iwbep$if_cp_resource_entity_set};