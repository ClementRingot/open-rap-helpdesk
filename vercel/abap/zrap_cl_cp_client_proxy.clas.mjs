const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_cp_client_proxy {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_CLIENT_PROXY';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_CLIENT_PROXY"];
  static ATTRIBUTES = {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"VERSION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "CLIENT": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}, "ROOT": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "CSRF": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}}};
  #handle;
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.#handle = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["handle"] = this.#handle;
  }
  async constructor_(INPUT) {
    let version = INPUT?.version;
    if (version?.getQualifiedName === undefined || version.getQualifiedName() !== "STRING") { version = undefined; }
    if (version === undefined) { version = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.version); }
    let client = INPUT?.client;
    if (client?.getQualifiedName === undefined || client.getQualifiedName() !== "IF_WEB_HTTP_CLIENT") { client = undefined; }
    if (client === undefined) { client = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"}).set(INPUT.client); }
    let root = INPUT?.root;
    let csrf = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.csrf) {csrf.set(INPUT.csrf);}
    if (INPUT === undefined || INPUT.csrf === undefined) {csrf = abap.builtin.abap_true;}
    let http = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_CLIENT", RTTIName: "\\CLASS=ZRAP_CL_HTTP_CLIENT"});
    if (abap.compare.initial(client)) {
      const unique1 = await (new abap.Classes['/IWBEP/CX_GATEWAY']()).constructor_({zrap_text: new abap.types.String().set(`client proxy: no HTTP client`)});
      unique1.EXTRA_CX = {"INTERNAL_FILENAME": "zrap_cl_cp_client_proxy.clas.abap","INTERNAL_LINE": 18};
      throw unique1;
    }
    await abap.statements.cast(http, client, {"INTERNAL_FILENAME": "zrap_cl_cp_client_proxy.clas.abap","INTERNAL_LINE": 20});
    this.#handle.set((await abap.Classes['ZRAP_EML'].odata_open({version: version, base: http.get().destination.get().url, destination: http.get().destination.get().name, root: new abap.types.String().set(`${abap.templateFormatting(root)}`), csrf: csrf, handle: 1})));
    return this;
  }
  async $iwbep$if_cp_client_proxy$create_resource_for_entity_set(INPUT) {
    let ro_resource = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESOURCE_ENTITY_SET", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESOURCE_ENTITY_SET"});
    let iv_entity_set_name = INPUT?.iv_entity_set_name;
    ro_resource.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_RESOURCE", RTTIName: "\\CLASS=ZRAP_CL_CP_RESOURCE"}).set(await (new abap.Classes['ZRAP_CL_CP_RESOURCE']()).constructor_({handle: this.#handle, set: new abap.types.String().set(`${abap.templateFormatting(iv_entity_set_name)}`)}))));
    return ro_resource;
  }
}
abap.Classes['ZRAP_CL_CP_CLIENT_PROXY'] = zrap_cl_cp_client_proxy;
export {zrap_cl_cp_client_proxy};