const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_cp_response {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_RESPONSE';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_RESPONSE_READ_LST","/IWBEP/IF_CP_RESPONSE_READ","/IWBEP/IF_CP_RESPONSE_CREATE","/IWBEP/IF_CP_RESPONSE_UPDATE"];
  static ATTRIBUTES = {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "COUNT": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "visibility": "I", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "COUNT": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "is_optional": "X", "parm_kind": "I", "type_name": "Integer8Type"}}}};
  #handle;
  #set;
  #json;
  #count;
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
    this.#json = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["json"] = this.#json;
    this.#count = new abap.types.Integer8({qualifiedName: "INT8"});
    this.FRIENDS_ACCESS_INSTANCE["count"] = this.#count;
  }
  async constructor_(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let json = INPUT?.json;
    if (json?.getQualifiedName === undefined || json.getQualifiedName() !== "STRING") { json = undefined; }
    if (json === undefined) { json = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.json); }
    let count = new abap.types.Integer8({qualifiedName: "INT8"});
    if (INPUT && INPUT.count) {count.set(INPUT.count);}
    this.me.get().#handle.set(handle);
    this.me.get().#set.set(set);
    this.me.get().#json.set(json);
    this.me.get().#count.set(count);
    return this;
  }
  async $iwbep$if_cp_response_read_lst$get_business_data(INPUT) {
    let et_business_data = INPUT?.et_business_data || abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    await abap.Classes['ZRAP_EML'].odata_fill({handle: this.#handle, set: this.#set, json: this.#json, target: et_business_data});
  }
  async $iwbep$if_cp_response_read_lst$get_count(INPUT) {
    let rv_count = new abap.types.Integer8({qualifiedName: "INT8"});
    rv_count.set(this.#count);
    return rv_count;
  }
  async $iwbep$if_cp_response_read$get_business_data(INPUT) {
    let es_business_data = INPUT?.es_business_data || new abap.types.Character(4);
    await abap.Classes['ZRAP_EML'].odata_fill({handle: this.#handle, set: this.#set, json: this.#json, target: es_business_data});
  }
  async $iwbep$if_cp_response_create$get_business_data(INPUT) {
    let es_business_data = INPUT?.es_business_data || new abap.types.Character(4);
    await abap.Classes['ZRAP_EML'].odata_fill({handle: this.#handle, set: this.#set, json: this.#json, target: es_business_data});
  }
  async $iwbep$if_cp_response_update$get_business_data(INPUT) {
    let es_business_data = INPUT?.es_business_data || new abap.types.Character(4);
    await abap.Classes['ZRAP_EML'].odata_fill({handle: this.#handle, set: this.#set, json: this.#json, target: es_business_data});
  }
}
abap.Classes['ZRAP_CL_CP_RESPONSE'] = zrap_cl_cp_response;
export {zrap_cl_cp_response};