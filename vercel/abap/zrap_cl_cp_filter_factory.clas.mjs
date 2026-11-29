const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_cp_filter_factory {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_FILTER_FACTORY';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_FILTER_FACTORY"];
  static ATTRIBUTES = {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}}};
  #handle;
  #set;
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.#handle = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["handle"] = this.#handle;
    this.#set = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["set"] = this.#set;
  }
  async constructor_(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    this.me.get().#handle.set(handle);
    this.me.get().#set.set(set);
    return this;
  }
  async $iwbep$if_cp_filter_factory$create_by_range(INPUT) {
    let ro_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"});
    let iv_property_path = INPUT?.iv_property_path;
    let it_range = INPUT?.it_range;
    ro_filter_node.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"}).set(await (new abap.Classes['ZRAP_CL_CP_FILTER_NODE']()).constructor_({expression: (await abap.Classes['ZRAP_EML'].odata_filter({handle: this.#handle, set: this.#set, property: new abap.types.String().set(`${abap.templateFormatting(iv_property_path)}`), range: it_range, expression: 1}))}))));
    return ro_filter_node;
  }
}
abap.Classes['ZRAP_CL_CP_FILTER_FACTORY'] = zrap_cl_cp_filter_factory;
export {zrap_cl_cp_filter_factory};