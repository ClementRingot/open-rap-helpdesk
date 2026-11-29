const {cx_root} = await import("./cx_root.clas.mjs");
function $t_enJhcF9jbF9jcF9yZXF1ZXN0LmNsYXMubWpz_1() { return new abap.types.Structure({
"property_path": new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}),
"descending": new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"})}, "/iwbep/if_cp_runtime_types=>ty_s_sort_order", undefined, {}, {}); }
class zrap_cl_cp_request {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_CP_REQUEST';
  static IMPLEMENTED_INTERFACES = ["/IWBEP/IF_CP_REQUEST_READ_LIST","/IWBEP/IF_CP_REQUEST_READ","/IWBEP/IF_CP_REQUEST_CREATE","/IWBEP/IF_CP_REQUEST_UPDATE","/IWBEP/IF_CP_REQUEST_DELETE"];
  static ATTRIBUTES = {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "KEY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "METHOD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "TOP": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SKIP": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "WITH_COUNT": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "NO_DATA": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "FILTER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "SELECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "ORDERBY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "PAYLOAD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "IF_MATCH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "/IWBEP/IF_CP_REQUEST_UPDATE~GCS_UPDATE_SEMANTIC": {"type": () => {return new abap.types.Structure({
  "patch": new abap.types.Character(5, {}),
  "put": new abap.types.Character(5, {})}, undefined, undefined, {}, {});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"SEND": {"visibility": "I", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"RESPONSE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_RESPONSE", RTTIName: "\\CLASS=ZRAP_CL_CP_RESPONSE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}},
  "SELECT_LIST": {"visibility": "I", "parameters": {"PROPERTIES": {"type": () => {return abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "CONSTRUCTOR": {"visibility": "U", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "KEY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "METHOD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}}};
  #handle;
  #set;
  #key;
  #method;
  #top;
  #skip;
  #with_count;
  #no_data;
  #filter;
  #select;
  #orderby;
  #payload;
  #if_match;
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
      "send": this.#send.bind(this),
      "select_list": this.#select_list.bind(this),
    };
    this.#handle = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["handle"] = this.#handle;
    this.#set = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["set"] = this.#set;
    this.#key = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["key"] = this.#key;
    this.#method = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["method"] = this.#method;
    this.#top = new abap.types.Integer({qualifiedName: "I"});
    this.#top.set(-1);
    this.FRIENDS_ACCESS_INSTANCE["top"] = this.#top;
    this.#skip = new abap.types.Integer({qualifiedName: "I"});
    this.FRIENDS_ACCESS_INSTANCE["skip"] = this.#skip;
    this.#with_count = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    this.FRIENDS_ACCESS_INSTANCE["with_count"] = this.#with_count;
    this.#no_data = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    this.FRIENDS_ACCESS_INSTANCE["no_data"] = this.#no_data;
    this.#filter = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["filter"] = this.#filter;
    this.#select = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["select"] = this.#select;
    this.#orderby = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["orderby"] = this.#orderby;
    this.#payload = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["payload"] = this.#payload;
    this.#if_match = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["if_match"] = this.#if_match;
    this.$iwbep$if_cp_request_update$gcs_update_semantic = abap.Classes['/IWBEP/IF_CP_REQUEST_UPDATE'].$iwbep$if_cp_request_update$gcs_update_semantic;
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
    let method = INPUT?.method;
    if (method?.getQualifiedName === undefined || method.getQualifiedName() !== "STRING") { method = undefined; }
    if (method === undefined) { method = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.method); }
    this.me.get().#handle.set(handle);
    this.me.get().#set.set(set);
    this.me.get().#key.set(key);
    this.me.get().#method.set(method);
    return this;
  }
  async #send(INPUT) {
    let response = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_RESPONSE", RTTIName: "\\CLASS=ZRAP_CL_CP_RESPONSE"});
    let json = new abap.types.String({qualifiedName: "STRING"});
    let count = new abap.types.Integer8({qualifiedName: "INT8"});
    await abap.Classes['ZRAP_EML'].odata_request({handle: this.#handle, method: this.#method, set: this.#set, key: this.#key, top: this.#top, skip: this.#skip, count: this.#with_count, no_data: this.#no_data, filter: this.#filter, select: this.#select, orderby: this.#orderby, payload: this.#payload, if_match: this.#if_match, json: json, total: count});
    response.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_RESPONSE", RTTIName: "\\CLASS=ZRAP_CL_CP_RESPONSE"}).set(await (new abap.Classes['ZRAP_CL_CP_RESPONSE']()).constructor_({handle: this.#handle, set: this.#set, json: json, count: count}))));
    return response;
  }
  async #select_list(INPUT) {
    let properties = INPUT?.properties;
    if (properties?.getQualifiedName === undefined || properties.getQualifiedName() !== "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_T_PROPERTY_PATH") { properties = undefined; }
    if (properties === undefined) { properties = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path").set(INPUT.properties); }
    let property = new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"});
    this.#select.clear();
    for await (const unique1 of abap.statements.loop(properties)) {
      property.set(unique1);
      this.#select.set((new abap.types.String({qualifiedName: "STRING"}).set(await (async () => {
        if (abap.compare.initial(this.#select)) { return property; }
        return new abap.types.String().set(`${abap.templateFormatting(this.#select)},${abap.templateFormatting(property)}`);
      })())));
    }
  }
  async $iwbep$if_cp_request_read_list$set_top(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    let iv_top = INPUT?.iv_top;
    if (iv_top?.getQualifiedName === undefined || iv_top.getQualifiedName() !== "I") { iv_top = undefined; }
    if (iv_top === undefined) { iv_top = new abap.types.Integer({qualifiedName: "I"}).set(INPUT.iv_top); }
    this.#top.set(iv_top);
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$set_skip(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    let iv_skip = INPUT?.iv_skip;
    if (iv_skip?.getQualifiedName === undefined || iv_skip.getQualifiedName() !== "I") { iv_skip = undefined; }
    if (iv_skip === undefined) { iv_skip = new abap.types.Integer({qualifiedName: "I"}).set(INPUT.iv_skip); }
    this.#skip.set(iv_skip);
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$request_count(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    this.#with_count.set(abap.builtin.abap_true);
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$request_no_business_data(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    this.#no_data.set(abap.builtin.abap_true);
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$create_filter_factory(INPUT) {
    let ro_filter_factory = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_FACTORY", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_FACTORY"});
    ro_filter_factory.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_FACTORY", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_FACTORY"}).set(await (new abap.Classes['ZRAP_CL_CP_FILTER_FACTORY']()).constructor_({handle: this.#handle, set: this.#set}))));
    return ro_filter_factory;
  }
  async $iwbep$if_cp_request_read_list$set_filter(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    let io_filter_node = INPUT?.io_filter_node;
    if (io_filter_node?.getQualifiedName === undefined || io_filter_node.getQualifiedName() !== "/IWBEP/IF_CP_FILTER_NODE") { io_filter_node = undefined; }
    if (io_filter_node === undefined) { io_filter_node = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_FILTER_NODE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_FILTER_NODE"}).set(INPUT.io_filter_node); }
    let node = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_CP_FILTER_NODE", RTTIName: "\\CLASS=ZRAP_CL_CP_FILTER_NODE"});
    await abap.statements.cast(node, io_filter_node, {"INTERNAL_FILENAME": "zrap_cl_cp_request.clas.abap","INTERNAL_LINE": 90});
    this.#filter.set(node.get().expression);
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$set_select_properties(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    let it_select_property = INPUT?.it_select_property;
    if (it_select_property?.getQualifiedName === undefined || it_select_property.getQualifiedName() !== "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_T_PROPERTY_PATH") { it_select_property = undefined; }
    if (it_select_property === undefined) { it_select_property = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path").set(INPUT.it_select_property); }
    await this.#select_list({properties: it_select_property});
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$set_orderby(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ_LIST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ_LIST"});
    let it_orderby_property = INPUT?.it_orderby_property;
    if (it_orderby_property?.getQualifiedName === undefined || it_orderby_property.getQualifiedName() !== "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_T_SORT_ORDER") { it_orderby_property = undefined; }
    if (it_orderby_property === undefined) { it_orderby_property = abap.types.TableFactory.construct($t_enJhcF9jbF9jcF9yZXF1ZXN0LmNsYXMubWpz_1(), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_sort_order").set(INPUT.it_orderby_property); }
    let order = $t_enJhcF9jbF9jcF9yZXF1ZXN0LmNsYXMubWpz_1();
    let item = new abap.types.String({qualifiedName: "STRING"});
    this.#orderby.clear();
    for await (const unique2 of abap.statements.loop(it_orderby_property)) {
      order.set(unique2);
      item.set((new abap.types.String({qualifiedName: "STRING"}).set(await (async () => {
        if (abap.compare.eq(order.get().descending, abap.builtin.abap_true)) { return new abap.types.String().set(`${abap.templateFormatting(order.get().property_path)} desc`); }
        return order.get().property_path;
      })())));
      this.#orderby.set((new abap.types.String({qualifiedName: "STRING"}).set(await (async () => {
        if (abap.compare.initial(this.#orderby)) { return item; }
        return new abap.types.String().set(`${abap.templateFormatting(this.#orderby)},${abap.templateFormatting(item)}`);
      })())));
    }
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read_list$execute(INPUT) {
    let ro_response = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_READ_LST", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_READ_LST"});
    ro_response.set((await this.#send({response: 1})));
    return ro_response;
  }
  async $iwbep$if_cp_request_read$set_select_properties(INPUT) {
    let ro_request = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_REQUEST_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_REQUEST_READ"});
    let it_select_property = INPUT?.it_select_property;
    if (it_select_property?.getQualifiedName === undefined || it_select_property.getQualifiedName() !== "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_T_PROPERTY_PATH") { it_select_property = undefined; }
    if (it_select_property === undefined) { it_select_property = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path").set(INPUT.it_select_property); }
    await this.#select_list({properties: it_select_property});
    ro_request.set(this.me);
    return ro_request;
  }
  async $iwbep$if_cp_request_read$execute(INPUT) {
    let ro_response = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_READ", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_READ"});
    ro_response.set((await this.#send({response: 1})));
    return ro_response;
  }
  async $iwbep$if_cp_request_create$set_business_data(INPUT) {
    let is_business_data = INPUT?.is_business_data;
    let it_provided_property = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");
    if (INPUT && INPUT.it_provided_property) {it_provided_property.set(INPUT.it_provided_property);}
    this.#payload.set((await abap.Classes['ZRAP_EML'].odata_payload({handle: this.#handle, set: this.#set, source: is_business_data, properties: it_provided_property, json: 1})));
  }
  async $iwbep$if_cp_request_create$execute(INPUT) {
    let ro_response = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_CREATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_CREATE"});
    ro_response.set((await this.#send({response: 1})));
    return ro_response;
  }
  async $iwbep$if_cp_request_update$set_business_data(INPUT) {
    let is_business_data = INPUT?.is_business_data;
    let it_provided_property = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");
    if (INPUT && INPUT.it_provided_property) {it_provided_property.set(INPUT.it_provided_property);}
    this.#payload.set((await abap.Classes['ZRAP_EML'].odata_payload({handle: this.#handle, set: this.#set, source: is_business_data, properties: it_provided_property, json: 1})));
  }
  async $iwbep$if_cp_request_update$set_if_match(INPUT) {
    let iv_if_match = INPUT?.iv_if_match;
    this.#if_match.set(iv_if_match);
  }
  async $iwbep$if_cp_request_update$execute(INPUT) {
    let ro_response = new abap.types.ABAPObject({qualifiedName: "/IWBEP/IF_CP_RESPONSE_UPDATE", RTTIName: "\\INTERFACE=/IWBEP/IF_CP_RESPONSE_UPDATE"});
    ro_response.set((await this.#send({response: 1})));
    return ro_response;
  }
  async $iwbep$if_cp_request_delete$set_if_match(INPUT) {
    let iv_if_match = INPUT?.iv_if_match;
    this.#if_match.set(iv_if_match);
  }
  async $iwbep$if_cp_request_delete$execute() {
    await this.#send();
  }
}
abap.Classes['ZRAP_CL_CP_REQUEST'] = zrap_cl_cp_request;
zrap_cl_cp_request.$iwbep$if_cp_request_update$gcs_update_semantic = new abap.types.Structure({
"patch": new abap.types.Character(5, {}),
"put": new abap.types.Character(5, {})}, undefined, undefined, {}, {});
zrap_cl_cp_request.$iwbep$if_cp_request_update$gcs_update_semantic.get().patch.set('PATCH');
zrap_cl_cp_request.$iwbep$if_cp_request_update$gcs_update_semantic.get().put.set('PUT');
export {zrap_cl_cp_request};