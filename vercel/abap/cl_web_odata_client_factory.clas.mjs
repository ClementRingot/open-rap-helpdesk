const {cx_root} = await import("./cx_root.clas.mjs");
class cl_web_odata_client_factory {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_WEB_ODATA_CLIENT_FACTORY';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_V2_REMOTE_PROXY": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_CLIENT_PROXY": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_CLIENT_PROXY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_CLIENT_PROXY"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IV_SERVICE_DEFINITION_NAME": {"type": () => {return new abap.types.Character(40, {"qualifiedName":"cl_web_odata_client_factory=>ty_service_definition_name"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "IO_HTTP_CLIENT": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}, "IV_RELATIVE_SERVICE_ROOT": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "IV_DO_FETCH_CSRF_TOKEN": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}},
  "CREATE_V4_REMOTE_PROXY": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RO_CLIENT_PROXY": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_CLIENT_PROXY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_CLIENT_PROXY"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "IV_SERVICE_DEFINITION_NAME": {"type": () => {return new abap.types.Character(40, {"qualifiedName":"cl_web_odata_client_factory=>ty_service_definition_name"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "IO_HTTP_CLIENT": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}, "IV_RELATIVE_SERVICE_ROOT": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "IV_DO_FETCH_CSRF_TOKEN": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async create_v2_remote_proxy(INPUT) {
    return cl_web_odata_client_factory.create_v2_remote_proxy(INPUT);
  }
  static async create_v2_remote_proxy(INPUT) {
    let ro_client_proxy = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_CLIENT_PROXY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_CLIENT_PROXY"});
    let iv_service_definition_name = new abap.types.Character(40, {"qualifiedName":"cl_web_odata_client_factory=>ty_service_definition_name"});
    if (INPUT && INPUT.iv_service_definition_name) {iv_service_definition_name.set(INPUT.iv_service_definition_name);}
    let io_http_client = INPUT?.io_http_client;
    if (io_http_client?.getQualifiedName === undefined || io_http_client.getQualifiedName() !== "IF_WEB_HTTP_CLIENT") { io_http_client = undefined; }
    if (io_http_client === undefined) { io_http_client = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"}).set(INPUT.io_http_client); }
    let iv_relative_service_root = INPUT?.iv_relative_service_root;
    let iv_do_fetch_csrf_token = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.iv_do_fetch_csrf_token) {iv_do_fetch_csrf_token.set(INPUT.iv_do_fetch_csrf_token);}
    if (INPUT === undefined || INPUT.iv_do_fetch_csrf_token === undefined) {iv_do_fetch_csrf_token = abap.builtin.abap_true;}
    ro_client_proxy.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_CLIENT_PROXY", RTTIName: "\\CLASS=ZRAP_CL_CP_CLIENT_PROXY"}).set(await (new abap.Classes['ZRAP_CL_CP_CLIENT_PROXY']()).constructor_({version: abap.CharacterFactory.get(1, '2'), client: io_http_client, root: iv_relative_service_root, csrf: iv_do_fetch_csrf_token}))));
    return ro_client_proxy;
  }
  async create_v4_remote_proxy(INPUT) {
    return cl_web_odata_client_factory.create_v4_remote_proxy(INPUT);
  }
  static async create_v4_remote_proxy(INPUT) {
    let ro_client_proxy = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_CLIENT_PROXY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_CLIENT_PROXY"});
    let iv_service_definition_name = new abap.types.Character(40, {"qualifiedName":"cl_web_odata_client_factory=>ty_service_definition_name"});
    if (INPUT && INPUT.iv_service_definition_name) {iv_service_definition_name.set(INPUT.iv_service_definition_name);}
    let io_http_client = INPUT?.io_http_client;
    if (io_http_client?.getQualifiedName === undefined || io_http_client.getQualifiedName() !== "IF_WEB_HTTP_CLIENT") { io_http_client = undefined; }
    if (io_http_client === undefined) { io_http_client = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"}).set(INPUT.io_http_client); }
    let iv_relative_service_root = INPUT?.iv_relative_service_root;
    let iv_do_fetch_csrf_token = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.iv_do_fetch_csrf_token) {iv_do_fetch_csrf_token.set(INPUT.iv_do_fetch_csrf_token);}
    if (INPUT === undefined || INPUT.iv_do_fetch_csrf_token === undefined) {iv_do_fetch_csrf_token = abap.builtin.abap_true;}
    ro_client_proxy.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_CLIENT_PROXY", RTTIName: "\\CLASS=ZRAP_CL_CP_CLIENT_PROXY"}).set(await (new abap.Classes['ZRAP_CL_CP_CLIENT_PROXY']()).constructor_({version: abap.CharacterFactory.get(1, '4'), client: io_http_client, root: iv_relative_service_root, csrf: iv_do_fetch_csrf_token}))));
    return ro_client_proxy;
  }
}
abap.Classes['CL_WEB_ODATA_CLIENT_FACTORY'] = cl_web_odata_client_factory;
cl_web_odata_client_factory.ty_service_definition_name = new abap.types.Character(40, {"qualifiedName":"cl_web_odata_client_factory=>ty_service_definition_name"});
export {cl_web_odata_client_factory};