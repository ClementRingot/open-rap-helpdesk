class $iwbep$if_cp_response_read_lst {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_RESPONSE_READ_LST';
  static ATTRIBUTES = {};
  static METHODS = {"GET_BUSINESS_DATA": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"ET_BUSINESS_DATA": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "E", "type_name": "TableType"}}},
  "GET_COUNT": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RV_COUNT": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "is_optional": " ", "parm_kind": "R", "type_name": "Integer8Type"}}}};
}
abap.Classes['/IWBEP/IF_CP_RESPONSE_READ_LST'] = $iwbep$if_cp_response_read_lst;
export {$iwbep$if_cp_response_read_lst};