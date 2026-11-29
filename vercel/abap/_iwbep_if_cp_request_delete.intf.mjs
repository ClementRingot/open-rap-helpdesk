class $iwbep$if_cp_request_delete {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_REQUEST_DELETE';
  static ATTRIBUTES = {};
  static METHODS = {"SET_IF_MATCH": {"visibility": "U", "parameters": {"IV_IF_MATCH": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "EXECUTE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {}}};
}
abap.Classes['/IWBEP/IF_CP_REQUEST_DELETE'] = $iwbep$if_cp_request_delete;
export {$iwbep$if_cp_request_delete};