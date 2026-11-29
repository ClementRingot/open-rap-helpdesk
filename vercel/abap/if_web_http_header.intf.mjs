class if_web_http_header {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_WEB_HTTP_HEADER';
  static ATTRIBUTES = {"ACCEPT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "ACCEPT_LANGUAGE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "AUTHORIZATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CONTENT_TYPE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CONTENT_LENGTH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "COOKIE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "ETAG": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_MATCH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "LOCATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "USER_AGENT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "ACCEPT_APPLICATION_JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CONTENT_TYPE_JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CONTENT_TYPE_XML": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CONTENT_TYPE_TEXT_PLAIN": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {};
}
abap.Classes['IF_WEB_HTTP_HEADER'] = if_web_http_header;
if_web_http_header.if_web_http_header$accept = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$accept.set('accept');
if_web_http_header.if_web_http_header$accept_language = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$accept_language.set('accept-language');
if_web_http_header.if_web_http_header$authorization = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$authorization.set('authorization');
if_web_http_header.if_web_http_header$content_type = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$content_type.set('content-type');
if_web_http_header.if_web_http_header$content_length = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$content_length.set('content-length');
if_web_http_header.if_web_http_header$cookie = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$cookie.set('cookie');
if_web_http_header.if_web_http_header$etag = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$etag.set('etag');
if_web_http_header.if_web_http_header$if_match = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$if_match.set('if-match');
if_web_http_header.if_web_http_header$location = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$location.set('location');
if_web_http_header.if_web_http_header$user_agent = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$user_agent.set('user-agent');
if_web_http_header.if_web_http_header$accept_application_json = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$accept_application_json.set('application/json');
if_web_http_header.if_web_http_header$content_type_json = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$content_type_json.set('application/json');
if_web_http_header.if_web_http_header$content_type_xml = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$content_type_xml.set('application/xml');
if_web_http_header.if_web_http_header$content_type_text_plain = new abap.types.String({qualifiedName: "STRING"});
if_web_http_header.if_web_http_header$content_type_text_plain.set('text/plain');
export {if_web_http_header};