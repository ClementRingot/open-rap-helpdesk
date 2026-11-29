const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_cp_resource {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_RESOURCE';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_RESOURCE_ENTITY_SET","/IWBEP/IF_CP_RESOURCE_ENTITY"];
  static ATTRIBUTES = {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "KEY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "KEY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}}};
  #handle;
  #set;
  #key;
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
    this.#key = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["key"] = this.#key;
  }
  async constructor_(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let key = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.key) {key.set(INPUT.key);}
    this.me.get().#handle.set(handle);
    this.me.get().#set.set(set);
    this.me.get().#key.set(key);
    return this;
  }
  async $iwbep$if_cp_resource_entity_set$create_request_for_read(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    ro_request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_CP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_CP_REQUEST']()).constructor_({handle: this.#handle, set: this.#set, method: abap.CharacterFactory.get(9, 'READ_LIST')}))));
    return ro_request;
  }
  async $iwbep$if_cp_resource_entity_set$create_request_for_create(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_CREATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_CREATE"});
    ro_request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_CP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_CP_REQUEST']()).constructor_({handle: this.#handle, set: this.#set, method: abap.CharacterFactory.get(4, 'POST')}))));
    return ro_request;
  }
  async $iwbep$if_cp_resource_entity_set$navigate_with_key(INPUT) {
    let ro_resource = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESOURCE_ENTITY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESOURCE_ENTITY"});
    let is_key_values = INPUT?.is_key_values;
    ro_resource.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_RESOURCE", RTTIName: "\\CLASS=ZRAP_CL_CP_RESOURCE"}).set(await (new abap.Classes['ZRAP_CL_CP_RESOURCE']()).constructor_({handle: this.#handle, set: this.#set, key: (await abap.Classes['ZRAP_EML'].odata_key({handle: this.#handle, set: this.#set, source: is_key_values, predicate: 1}))}))));
    return ro_resource;
  }
  async $iwbep$if_cp_resource_entity$create_request_for_read(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ"});
    ro_request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_CP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_CP_REQUEST']()).constructor_({handle: this.#handle, set: this.#set, key: this.#key, method: abap.CharacterFactory.get(3, 'GET')}))));
    return ro_request;
  }
  async $iwbep$if_cp_resource_entity$create_request_for_update(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_UPDATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_UPDATE"});
    let iv_update_semantic = INPUT?.iv_update_semantic || new abap.types.Character();
    if (INPUT === undefined || INPUT.iv_update_semantic === undefined) {iv_update_semantic = abap.CharacterFactory.get(5, 'PATCH');}
    ro_request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_CP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_CP_REQUEST']()).constructor_({handle: this.#handle, set: this.#set, key: this.#key, method: abap.builtin.to_upper({val: new abap.types.String().set(`${abap.templateFormatting(iv_update_semantic)}`)})}))));
    return ro_request;
  }
  async $iwbep$if_cp_resource_entity$create_request_for_delete(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_DELETE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_DELETE"});
    ro_request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_CP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_CP_REQUEST']()).constructor_({handle: this.#handle, set: this.#set, key: this.#key, method: abap.CharacterFactory.get(6, 'DELETE')}))));
    return ro_request;
  }
}
abap.Classes['ZRAP_CL_CP_RESOURCE'] = zrap_cl_cp_resource;
export {zrap_cl_cp_resource};