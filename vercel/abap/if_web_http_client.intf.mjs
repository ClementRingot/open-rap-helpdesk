class if_web_http_client {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_WEB_HTTP_CLIENT';
  static ATTRIBUTES = {"GET": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "POST": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "PUT": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "PATCH": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "DELETE": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "HEAD": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "OPTIONS": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"GET_HTTP_REQUEST": {"visibility": "U", "parameters": {"R_REQUEST": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_REQUEST", RTTIName: "\\INTERFACE=IF_WEB_HTTP_REQUEST"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}}},
  "EXECUTE": {"visibility": "U", "exceptions": ["CX_WEB_HTTP_CLIENT_ERROR"], "parameters": {"R_RESPONSE": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_RESPONSE", RTTIName: "\\INTERFACE=IF_WEB_HTTP_RESPONSE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "I_METHOD": {"type": () => {return new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "I_TIMEOUT": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}}},
  "CLOSE": {"visibility": "U", "exceptions": ["CX_WEB_HTTP_CLIENT_ERROR"], "parameters": {}}};
}
abap.Classes['IF_WEB_HTTP_CLIENT'] = if_web_http_client;
if_web_http_client.if_web_http_client$get = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$get.set('GET');
if_web_http_client.if_web_http_client$post = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$post.set('POST');
if_web_http_client.if_web_http_client$put = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$put.set('PUT');
if_web_http_client.if_web_http_client$patch = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$patch.set('PATCH');
if_web_http_client.if_web_http_client$delete = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$delete.set('DELETE');
if_web_http_client.if_web_http_client$head = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$head.set('HEAD');
if_web_http_client.if_web_http_client$options = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
if_web_http_client.if_web_http_client$options.set('OPTIONS');
if_web_http_client.method = new abap.types.String({qualifiedName: "IF_WEB_HTTP_CLIENT=>METHOD"});
export {if_web_http_client};