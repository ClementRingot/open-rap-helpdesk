class $iwbep$if_cp_request_update {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_REQUEST_UPDATE';
  static ATTRIBUTES = {"GCS_UPDATE_SEMANTIC": {"type": () => {return new abap.types.Structure({
  "patch": new abap.types.Character(5, {}),
  "put": new abap.types.Character(5, {})}, undefined, undefined, {}, {});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"SET_BUSINESS_DATA": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"IS_BUSINESS_DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}, "IT_PROVIDED_PROPERTY": {"type": () => {return abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}}},
  "SET_IF_MATCH": {"visibility": "U", "parameters": {"IV_IF_MATCH": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "EXECUTE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_RESPONSE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_UPDATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_UPDATE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_REQUEST_UPDATE'] = $iwbep$if_cp_request_update;
$iwbep$if_cp_request_update.$iwbep$if_cp_request_update$gcs_update_semantic = new abap.types.Structure({
"patch": new abap.types.Character(5, {}),
"put": new abap.types.Character(5, {})}, undefined, undefined, {}, {});
$iwbep$if_cp_request_update.$iwbep$if_cp_request_update$gcs_update_semantic.get().patch.set('PATCH');
$iwbep$if_cp_request_update.$iwbep$if_cp_request_update$gcs_update_semantic.get().put.set('PUT');
export {$iwbep$if_cp_request_update};