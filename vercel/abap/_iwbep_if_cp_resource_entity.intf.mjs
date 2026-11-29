class $iwbep$if_cp_resource_entity {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_RESOURCE_ENTITY';
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_REQUEST_FOR_READ": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}},
  "CREATE_REQUEST_FOR_UPDATE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_UPDATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_UPDATE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IV_UPDATE_SEMANTIC": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "CREATE_REQUEST_FOR_DELETE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_DELETE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_DELETE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_RESOURCE_ENTITY'] = $iwbep$if_cp_resource_entity;
export {$iwbep$if_cp_resource_entity};