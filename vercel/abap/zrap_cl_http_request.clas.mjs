const {cx_root} = await import("./cx_root.clas.mjs");
function $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_0() { return new abap.types.Structure({
"name": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-NAME"}),
"value": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-VALUE"})}, "zrap_if_http=>ty_header", undefined, {}, {}); }
function $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_1() { return abap.types.TableFactory.construct($t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_0(), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_if_http=>tt_header"); }
function $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_2() { return new abap.types.Structure({
"name": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-NAME"}),
"value": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-VALUE"})}, "if_web_http_request=>name_value_pair", undefined, {}, {}); }
function $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_3() { return abap.types.TableFactory.construct($t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_2(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "if_web_http_request=>name_value_pairs"); }
class zrap_cl_http_request {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_HTTP_REQUEST';
  static IMPLEMENTED_INTERFACES = ["IF_WEB_HTTP_REQUEST"];
  static ATTRIBUTES = {"PATH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "QUERY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "HEADERS": {"type": () => {return $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_1();}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "FORM": {"type": () => {return $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_1();}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "BINARY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "}};
  static METHODS = {};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.path = new abap.types.String({qualifiedName: "STRING"});
    this.query = new abap.types.String({qualifiedName: "STRING"});
    this.headers = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_1();
    this.form = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_1();
    this.body = new abap.types.String({qualifiedName: "STRING"});
    this.binary = new abap.types.XString({qualifiedName: "XSTRING"});
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async if_web_http_request$set_uri_path(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_uri_path = INPUT?.i_uri_path;
    this.path.set(i_uri_path);
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$get_uri_path(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    r_value.set(this.path);
    return r_value;
  }
  async if_web_http_request$set_query(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let query = INPUT?.query;
    this.me.get().query.set(query);
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$set_header_field(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_name = INPUT?.i_name;
    let i_value = INPUT?.i_value;
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(abap.builtin.to_lower({val: new abap.types.String().set(`${abap.templateFormatting(i_name)}`)}));
    await abap.statements.deleteInternal(this.headers,{where: async (I) => {return abap.compare.eq(I.name, name);}});
    abap.statements.append({source: $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_0().setField("name", name).setField("value", new abap.types.String().set(`${abap.templateFormatting(i_value)}`)), target: this.headers});
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$get_header_field(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    let i_name = INPUT?.i_name;
    let header = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_0();
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(abap.builtin.to_lower({val: new abap.types.String().set(`${abap.templateFormatting(i_name)}`)}));
    abap.statements.readTable(this.headers,{into: header,
      withKey: (i) => {return abap.compare.eq(i.name, name);},
      withKeyValue: [{key: (i) => {return i.name}, value: name}],
      usesTableLine: false,
      withKeySimple: {"name": name}});
    if (abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) {
      r_value.set(header.get().value);
    }
    return r_value;
  }
  async if_web_http_request$set_header_fields(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_fields = INPUT?.i_fields;
    if (i_fields?.getQualifiedName === undefined || i_fields.getQualifiedName() !== "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIRS") { i_fields = undefined; }
    if (i_fields === undefined) { i_fields = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_3().set(INPUT.i_fields); }
    let field = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_2();
    for await (const unique1 of abap.statements.loop(i_fields)) {
      field.set(unique1);
      await this.if_web_http_request$set_header_field({i_name: field.get().name, i_value: field.get().value});
    }
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$get_header_fields(INPUT) {
    let r_value = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_3();
    r_value.set(this.headers);
    return r_value;
  }
  async if_web_http_request$delete_header_field(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_name = INPUT?.i_name;
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(abap.builtin.to_lower({val: new abap.types.String().set(`${abap.templateFormatting(i_name)}`)}));
    await abap.statements.deleteInternal(this.headers,{where: async (I) => {return abap.compare.eq(I.name, name);}});
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$set_content_type(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let content_type = INPUT?.content_type;
    r_value.set((await this.if_web_http_request$set_header_field({i_name: abap.CharacterFactory.get(12, 'content-type'), i_value: content_type, r_value: 1})));
    return r_value;
  }
  async if_web_http_request$get_content_type(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    r_value.set((await this.if_web_http_request$get_header_field({i_name: abap.CharacterFactory.get(12, 'content-type'), r_value: 1})));
    return r_value;
  }
  async if_web_http_request$set_text(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_text = INPUT?.i_text;
    this.body.set(i_text);
    this.binary.clear();
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$get_text(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    r_value.set(this.body);
    return r_value;
  }
  async if_web_http_request$set_binary(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_data = INPUT?.i_data;
    this.binary.set(i_data);
    this.body.clear();
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$get_binary(INPUT) {
    let r_value = new abap.types.XString({qualifiedName: "XSTRING"});
    r_value.set(this.binary);
    return r_value;
  }
  async if_web_http_request$set_form_field(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_name = INPUT?.i_name;
    let i_value = INPUT?.i_value;
    abap.statements.append({source: $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_0().setField("name", new abap.types.String().set(`${abap.templateFormatting(i_name)}`)).setField("value", new abap.types.String().set(`${abap.templateFormatting(i_value)}`)), target: this.form});
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$set_form_fields(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_fields = INPUT?.i_fields;
    if (i_fields?.getQualifiedName === undefined || i_fields.getQualifiedName() !== "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIRS") { i_fields = undefined; }
    if (i_fields === undefined) { i_fields = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_3().set(INPUT.i_fields); }
    let field = $t_enJhcF9jbF9odHRwX3JlcXVlc3QuY2xhcy5tanM_2();
    for await (const unique2 of abap.statements.loop(i_fields)) {
      field.set(unique2);
      await this.if_web_http_request$set_form_field({i_name: field.get().name, i_value: field.get().value});
    }
    r_value.set(this.me);
    return r_value;
  }
  async if_web_http_request$set_authorization_basic(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_username = INPUT?.i_username;
    let i_password = INPUT?.i_password;
    let token = new abap.types.String({qualifiedName: "STRING"});
    token.set((await abap.Classes['ZRAP_EML'].base64_encode({text: new abap.types.String().set(`${abap.templateFormatting(i_username)}:${abap.templateFormatting(i_password)}`), result: 1})));
    r_value.set((await this.if_web_http_request$set_header_field({i_name: abap.CharacterFactory.get(13, 'authorization'), i_value: new abap.types.String().set(`Basic ${abap.templateFormatting(token)}`), r_value: 1})));
    return r_value;
  }
  async if_web_http_request$set_authorization_bearer(INPUT) {
    let r_value = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    let i_bearer = INPUT?.i_bearer;
    r_value.set((await this.if_web_http_request$set_header_field({i_name: abap.CharacterFactory.get(13, 'authorization'), i_value: new abap.types.String().set(`Bearer ${abap.templateFormatting(i_bearer)}`), r_value: 1})));
    return r_value;
  }
}
abap.Classes['ZRAP_CL_HTTP_REQUEST'] = zrap_cl_http_request;
export {zrap_cl_http_request};