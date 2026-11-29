class $iwbep$if_cp_filter_node {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = '/IWBEP/IF_CP_FILTER_NODE';
  static ATTRIBUTES = {};
  static METHODS = {"AND": {"visibility": "U", "parameters": {"RO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}}},
  "OR": {"visibility": "U", "parameters": {"RO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}}},
  "NOT": {"visibility": "U", "parameters": {"RO_FILTER_NODE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}}};
}
abap.Classes['/IWBEP/IF_CP_FILTER_NODE'] = $iwbep$if_cp_filter_node;
export {$iwbep$if_cp_filter_node};