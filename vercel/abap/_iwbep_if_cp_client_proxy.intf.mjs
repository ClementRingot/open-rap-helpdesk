class $iwbep$if_cp_client_proxy {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_CLIENT_PROXY';
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_RESOURCE_FOR_ENTITY_SET": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_RESOURCE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESOURCE_ENTITY_SET", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESOURCE_ENTITY_SET"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IV_ENTITY_SET_NAME": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_CLIENT_PROXY'] = $iwbep$if_cp_client_proxy;
export {$iwbep$if_cp_client_proxy};