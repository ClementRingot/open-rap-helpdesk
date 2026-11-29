class $iwbep$if_cp_filter_factory {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_FILTER_FACTORY';
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_BY_RANGE": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IV_PROPERTY_PATH": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "IT_RANGE": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}}};
}
abap.Classes['/IWBEP/IF_CP_FILTER_FACTORY'] = $iwbep$if_cp_filter_factory;
export {$iwbep$if_cp_filter_factory};