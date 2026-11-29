function $t_I2l3YmVwI2lmX2NwX3J1bnRpbWVfdHlwZXMuaW50Zi5tanM_0() { return new abap.types.Structure({
"property_path": new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}),
"descending": new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"})}, "/iwbep/if_cp_runtime_types=>ty_s_sort_order", undefined, {}, {}); }
class $iwbep$if_cp_runtime_types {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_RUNTIME_TYPES';
  static ATTRIBUTES = {};
  static METHODS = {};
}
abap.Classes['/IWBEP/IF_CP_RUNTIME_TYPES'] = $iwbep$if_cp_runtime_types;$iwbep$if_cp_runtime_types.ty_entity_set_name = new abap.types.Character(128, {"qualifiedName":"/iwbep/if_cp_runtime_types=>ty_entity_set_name"});
$iwbep$if_cp_runtime_types.ty_entity_type_name = new abap.types.Character(128, {"qualifiedName":"/iwbep/if_cp_runtime_types=>ty_entity_type_name"});
$iwbep$if_cp_runtime_types.ty_complex_type_name = new abap.types.Character(128, {"qualifiedName":"/iwbep/if_cp_runtime_types=>ty_complex_type_name"});
$iwbep$if_cp_runtime_types.ty_property_path = new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"});
$iwbep$if_cp_runtime_types.ty_t_property_path = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");
$iwbep$if_cp_runtime_types.ty_s_sort_order = $t_I2l3YmVwI2lmX2NwX3J1bnRpbWVfdHlwZXMuaW50Zi5tanM_0();
$iwbep$if_cp_runtime_types.ty_t_sort_order = abap.types.TableFactory.construct($t_I2l3YmVwI2lmX2NwX3J1bnRpbWVfdHlwZXMuaW50Zi5tanM_0(), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_sort_order");
export {$iwbep$if_cp_runtime_types};