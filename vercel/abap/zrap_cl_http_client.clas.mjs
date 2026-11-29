const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_http_client {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_HTTP_CLIENT';
  static IMPLEMENTED_INTERFACES = ["IF_WEB_HTTP_CLIENT"];
  static ATTRIBUTES = {"DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_HTTP_REQUEST"});}, "visibility": "I", "is_constant": " ", "is_class": " "},
  "IF_WEB_HTTP_CLIENT~GET": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~POST": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~PUT": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~PATCH": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~DELETE": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~HEAD": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_WEB_HTTP_CLIENT~OPTIONS": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}}}};
  #request;
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.destination = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"});
    this.#request = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_HTTP_REQUEST"});
    this.FRIENDS_ACCESS_INSTANCE["request"] = this.#request;
    this.if_web_http_client$get = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$get;
    this.if_web_http_client$post = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$post;
    this.if_web_http_client$put = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$put;
    this.if_web_http_client$patch = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$patch;
    this.if_web_http_client$delete = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$delete;
    this.if_web_http_client$head = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$head;
    this.if_web_http_client$options = abap.Classes['IF_WEB_HTTP_CLIENT'].if_web_http_client$options;
  }
  async constructor_(INPUT) {
    let destination = INPUT?.destination;
    if (destination?.getQualifiedName === undefined || destination.getQualifiedName() !== "ZRAP_CL_HTTP_DESTINATION") { destination = undefined; }
    if (destination === undefined) { destination = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"}).set(INPUT.destination); }
    this.me.get().destination.set(destination);
    this.#request.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_REQUEST", RTTIName: "\\CLASS=ZRAP_CL_HTTP_REQUEST"}).set(await (new abap.Classes['ZRAP_CL_HTTP_REQUEST']()).constructor_())));
    return this;
  }
  async if_web_http_client$get_http_request(INPUT) {
    let r_request = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});
    r_request.set(this.#request);
    return r_request;
  }
  async if_web_http_client$execute(INPUT) {
    let r_response = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_RESPONSE", RTTIName: "\\INTERFACE=IF_WEB_HTTP_RESPONSE"});
    let i_method = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
    if (INPUT && INPUT.i_method) {i_method.set(INPUT.i_method);}
    if (INPUT === undefined || INPUT.i_method === undefined) {i_method = abap.CharacterFactory.get(3, 'GET');}
    let i_timeout = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.i_timeout) {i_timeout.set(INPUT.i_timeout);}
    if (INPUT === undefined || INPUT.i_timeout === undefined) {i_timeout = abap.IntegerFactory.get(0);}
    let status = new abap.types.Integer({qualifiedName: "I"});
    let reason = new abap.types.String({qualifiedName: "STRING"});
    let headers = abap.types.TableFactory.construct(new abap.types.Structure({
    "name": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-NAME"}),
    "value": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-VALUE"})}, "zrap_if_http=>ty_header", undefined, {}, {}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_if_http=>tt_header");
    let body = new abap.types.String({qualifiedName: "STRING"});
    let binary = new abap.types.XString({qualifiedName: "XSTRING"});
    await abap.Classes['ZRAP_EML'].http_execute({method: i_method, base: this.destination.get().url, path: this.#request.get().path, query: this.#request.get().query, destination: this.destination.get().name, headers: this.#request.get().headers, form: this.#request.get().form, body: this.#request.get().body, binary: this.#request.get().binary, timeout: i_timeout, status: status, reason: reason, response_headers: headers, response_body: body, response_binary: binary});
    r_response.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_RESPONSE", RTTIName: "\\CLASS=ZRAP_CL_HTTP_RESPONSE"}).set(await (new abap.Classes['ZRAP_CL_HTTP_RESPONSE']()).constructor_({status: status, reason: reason, headers: headers, body: body, binary: binary}))));
    return r_response;
  }
  async if_web_http_client$close() {
  }
}
abap.Classes['ZRAP_CL_HTTP_CLIENT'] = zrap_cl_http_client;
zrap_cl_http_client.if_web_http_client$get = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$get.set('GET');
zrap_cl_http_client.if_web_http_client$post = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$post.set('POST');
zrap_cl_http_client.if_web_http_client$put = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$put.set('PUT');
zrap_cl_http_client.if_web_http_client$patch = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$patch.set('PATCH');
zrap_cl_http_client.if_web_http_client$delete = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$delete.set('DELETE');
zrap_cl_http_client.if_web_http_client$head = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$head.set('HEAD');
zrap_cl_http_client.if_web_http_client$options = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
zrap_cl_http_client.if_web_http_client$options.set('OPTIONS');
export {zrap_cl_http_client};