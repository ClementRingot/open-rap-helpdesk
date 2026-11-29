const {cx_root} = await import("./cx_root.clas.mjs");
function $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_0() { return new abap.types.Structure({
"name": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-NAME"}),
"value": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-VALUE"})}, "zrap_if_http=>ty_header", undefined, {}, {}); }
function $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_1() { return abap.types.TableFactory.construct($t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_0(), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_if_http=>tt_header"); }
class zrap_cl_http_response {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_HTTP_RESPONSE';
  static IMPLEMENTED_INTERFACES = ["IF_WEB_HTTP_RESPONSE"];
  static ATTRIBUTES = {"STATUS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "REASON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "HEADERS": {"type": () => {return $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_1();}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "BINARY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "visibility": "I", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"STATUS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "I", "type_name": "IntegerType"}, "REASON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "HEADERS": {"type": () => {return $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_1();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "BINARY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "XStringType"}}}};
  #status;
  #reason;
  #headers;
  #body;
  #binary;
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.#status = new abap.types.Integer({qualifiedName: "I"});
    this.FRIENDS_ACCESS_INSTANCE["status"] = this.#status;
    this.#reason = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["reason"] = this.#reason;
    this.#headers = $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_1();
    this.FRIENDS_ACCESS_INSTANCE["headers"] = this.#headers;
    this.#body = new abap.types.String({qualifiedName: "STRING"});
    this.FRIENDS_ACCESS_INSTANCE["body"] = this.#body;
    this.#binary = new abap.types.XString({qualifiedName: "XSTRING"});
    this.FRIENDS_ACCESS_INSTANCE["binary"] = this.#binary;
  }
  async constructor_(INPUT) {
    let status = INPUT?.status;
    if (status?.getQualifiedName === undefined || status.getQualifiedName() !== "I") { status = undefined; }
    if (status === undefined) { status = new abap.types.Integer({qualifiedName: "I"}).set(INPUT.status); }
    let reason = INPUT?.reason;
    if (reason?.getQualifiedName === undefined || reason.getQualifiedName() !== "STRING") { reason = undefined; }
    if (reason === undefined) { reason = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.reason); }
    let headers = INPUT?.headers;
    if (headers?.getQualifiedName === undefined || headers.getQualifiedName() !== "ZRAP_IF_HTTP=>TT_HEADER") { headers = undefined; }
    if (headers === undefined) { headers = $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_1().set(INPUT.headers); }
    let body = INPUT?.body;
    if (body?.getQualifiedName === undefined || body.getQualifiedName() !== "STRING") { body = undefined; }
    if (body === undefined) { body = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.body); }
    let binary = INPUT?.binary;
    if (binary?.getQualifiedName === undefined || binary.getQualifiedName() !== "XSTRING") { binary = undefined; }
    if (binary === undefined) { binary = new abap.types.XString({qualifiedName: "XSTRING"}).set(INPUT.binary); }
    this.me.get().#status.set(status);
    this.me.get().#reason.set(reason);
    this.me.get().#headers.set(headers);
    this.me.get().#body.set(body);
    this.me.get().#binary.set(binary);
    return this;
  }
  async if_web_http_response$get_status(INPUT) {
    let r_value = new abap.types.Structure({
    "code": new abap.types.Integer({qualifiedName: "IF_WEB_HTTP_RESPONSE=>HTTP_STATUS-CODE"}),
    "reason": new abap.types.String({qualifiedName: "IF_WEB_HTTP_RESPONSE=>HTTP_STATUS-REASON"})}, "if_web_http_response=>http_status", undefined, {}, {});
    r_value.get().code.set(this.#status);
    r_value.get().reason.set(this.#reason);
    return r_value;
  }
  async if_web_http_response$get_text(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    r_value.set(this.#body);
    return r_value;
  }
  async if_web_http_response$get_binary(INPUT) {
    let r_value = new abap.types.XString({qualifiedName: "XSTRING"});
    r_value.set(this.#binary);
    return r_value;
  }
  async if_web_http_response$get_header_field(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    let i_name = INPUT?.i_name;
    let header = $t_enJhcF9jbF9odHRwX3Jlc3BvbnNlLmNsYXMubWpz_0();
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(abap.builtin.to_lower({val: new abap.types.String().set(`${abap.templateFormatting(i_name)}`)}));
    abap.statements.readTable(this.#headers,{into: header,
      withKey: (i) => {return abap.compare.eq(i.name, name);},
      withKeyValue: [{key: (i) => {return i.name}, value: name}],
      usesTableLine: false,
      withKeySimple: {"name": name}});
    if (abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) {
      r_value.set(header.get().value);
    }
    return r_value;
  }
  async if_web_http_response$get_header_fields(INPUT) {
    let r_value = abap.types.TableFactory.construct(new abap.types.Structure({
    "name": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-NAME"}),
    "value": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-VALUE"})}, "if_web_http_request=>name_value_pair", undefined, {}, {}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "if_web_http_request=>name_value_pairs");
    r_value.set(this.#headers);
    return r_value;
  }
  async if_web_http_response$get_content_type(INPUT) {
    let r_value = new abap.types.String({qualifiedName: "STRING"});
    r_value.set((await this.if_web_http_response$get_header_field({i_name: abap.CharacterFactory.get(12, 'content-type'), r_value: 1})));
    return r_value;
  }
}
abap.Classes['ZRAP_CL_HTTP_RESPONSE'] = zrap_cl_http_response;
export {zrap_cl_http_response};