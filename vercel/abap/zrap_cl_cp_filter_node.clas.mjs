const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_cp_filter_node {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_FILTER_NODE';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_FILTER_NODE"];
  static ATTRIBUTES = {"EXPRESSION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"EXPRESSION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.expression = new abap.types.String({qualifiedName: "STRING"});
  }
  async constructor_(INPUT) {
    let expression = INPUT?.expression;
    if (expression?.getQualifiedName === undefined || expression.getQualifiedName() !== "STRING") { expression = undefined; }
    if (expression === undefined) { expression = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.expression); }
    this.me.get().expression.set(expression);
    return this;
  }
  async $iwbep$if_cp_filter_node$and(INPUT) {
    let ro_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});
    let io_filter_node = INPUT?.io_filter_node;
    if (io_filter_node?.getQualifiedName === undefined || io_filter_node.getQualifiedName() !== "/IWBEP/IF_CP_FILTER_NODE") { io_filter_node = undefined; }
    if (io_filter_node === undefined) { io_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"}).set(INPUT.io_filter_node); }
    let other = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"});
    await abap.statements.cast(other, io_filter_node, {"INTERNAL_FILENAME": "zrap_cl_cp_filter_node.clas.abap","INTERNAL_LINE": 15});
    ro_filter_node.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"}).set(await (new abap.Classes['ZRAP_CL_CP_FILTER_NODE']()).constructor_({expression: new abap.types.String().set(`(${abap.templateFormatting(this.expression)}) and (${abap.templateFormatting(other.get().expression)})`)}))));
    return ro_filter_node;
  }
  async $iwbep$if_cp_filter_node$or(INPUT) {
    let ro_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});
    let io_filter_node = INPUT?.io_filter_node;
    if (io_filter_node?.getQualifiedName === undefined || io_filter_node.getQualifiedName() !== "/IWBEP/IF_CP_FILTER_NODE") { io_filter_node = undefined; }
    if (io_filter_node === undefined) { io_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"}).set(INPUT.io_filter_node); }
    let other = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"});
    await abap.statements.cast(other, io_filter_node, {"INTERNAL_FILENAME": "zrap_cl_cp_filter_node.clas.abap","INTERNAL_LINE": 21});
    ro_filter_node.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"}).set(await (new abap.Classes['ZRAP_CL_CP_FILTER_NODE']()).constructor_({expression: new abap.types.String().set(`(${abap.templateFormatting(this.expression)}) or (${abap.templateFormatting(other.get().expression)})`)}))));
    return ro_filter_node;
  }
  async $iwbep$if_cp_filter_node$not(INPUT) {
    let ro_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});
    ro_filter_node.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"}).set(await (new abap.Classes['ZRAP_CL_CP_FILTER_NODE']()).constructor_({expression: new abap.types.String().set(`not (${abap.templateFormatting(this.expression)})`)}))));
    return ro_filter_node;
  }
}
abap.Classes['ZRAP_CL_CP_FILTER_NODE'] = zrap_cl_cp_filter_node;
export {zrap_cl_cp_filter_node};