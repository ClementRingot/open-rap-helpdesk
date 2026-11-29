class $iwbep$if_cp_response_create {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_RESPONSE_CREATE';
  static ATTRIBUTES = {};
  static METHODS = {"GET_BUSINESS_DATA": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"ES_BUSINESS_DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "E", "type_name": "DataType"}}}};
}
abap.Classes['/IWBEP/IF_CP_RESPONSE_CREATE'] = $iwbep$if_cp_response_create;
export {$iwbep$if_cp_response_create};