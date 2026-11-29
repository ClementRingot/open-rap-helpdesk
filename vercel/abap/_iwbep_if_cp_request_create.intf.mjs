class $iwbep$if_cp_request_create {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_REQUEST_CREATE';
  static ATTRIBUTES = {};
  static METHODS = {"SET_BUSINESS_DATA": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"IS_BUSINESS_DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}, "IT_PROVIDED_PROPERTY": {"type": () => {return abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}}},
  "EXECUTE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_RESPONSE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_CREATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_CREATE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_REQUEST_CREATE'] = $iwbep$if_cp_request_create;
export {$iwbep$if_cp_request_create};