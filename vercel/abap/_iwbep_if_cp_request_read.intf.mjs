class $iwbep$if_cp_request_read {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_REQUEST_READ';
  static ATTRIBUTES = {};
  static METHODS = {"SET_SELECT_PROPERTIES": {"visibility": "U", "parameters": {"RO_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IT_SELECT_PROPERTY": {"type": () => {return abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "EXECUTE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_RESPONSE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_READ"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_REQUEST_READ'] = $iwbep$if_cp_request_read;
export {$iwbep$if_cp_request_read};