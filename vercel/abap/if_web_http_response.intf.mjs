function $t_aWZfd2ViX2h0dHBfcmVzcG9uc2UuaW50Zi5tanM_0() { return new abap.types.Structure({
"code": new abap.types.Integer({qualifiedName: "IF_WEB_HTTP_RESPONSE=>HTTP_STATUS-CODE"}),
"reason": new abap.types.String({qualifiedName: "IF_WEB_HTTP_RESPONSE=>HTTP_STATUS-REASON"})}, "if_web_http_response=>http_status", undefined, {}, {}); }
class if_web_http_response {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_WEB_HTTP_RESPONSE';
  static ATTRIBUTES = {};
  static METHODS = {"GET_STATUS": {"visibility": "U", "parameters": {"R_VALUE": {"type": () => {return $t_aWZfd2ViX2h0dHBfcmVzcG9uc2UuaW50Zi5tanM_0();}, "is_optional": " ", "parm_kind": "R", "type_name": "StructureType"}}},
  "GET_TEXT": {"visibility": "U", "exceptions": ["CX_WEB_MESSAGE_ERROR"], "parameters": {"R_VALUE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}},
  "GET_BINARY": {"visibility": "U", "exceptions": ["CX_WEB_MESSAGE_ERROR"], "parameters": {"R_VALUE": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "XStringType"}}},
  "GET_HEADER_FIELD": {"visibility": "U", "parameters": {"R_VALUE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "I_NAME": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "GET_HEADER_FIELDS": {"visibility": "U", "parameters": {"R_VALUE": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Structure({
  "name": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-NAME"}),
  "value": new abap.types.String({qualifiedName: "IF_WEB_HTTP_REQUEST=>NAME_VALUE_PAIR-VALUE"})}, "if_web_http_request=>name_value_pair", undefined, {}, {}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "if_web_http_request=>name_value_pairs");}, "is_optional": " ", "parm_kind": "R", "type_name": "TableType"}}},
  "GET_CONTENT_TYPE": {"visibility": "U", "parameters": {"R_VALUE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}}};
}
abap.Classes['IF_WEB_HTTP_RESPONSE'] = if_web_http_response;if_web_http_response.http_status = $t_aWZfd2ViX2h0dHBfcmVzcG9uc2UuaW50Zi5tanM_0();
export {if_web_http_response};