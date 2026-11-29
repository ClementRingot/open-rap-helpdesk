const {cx_root} = await import("./cx_root.clas.mjs");
function $t_enJhcF9lbWwuY2xhcy5tanM_1() { return abap.types.TableFactory.construct(new abap.types.Structure({
"name": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-NAME"}),
"value": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-VALUE"})}, "zrap_if_http=>ty_header", undefined, {}, {}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_if_http=>tt_header"); }
class zrap_eml {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_EML';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"BEGIN": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "LOCAL": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "PRIVILEGED": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}},
  "END": {"visibility": "U", "is_class": "X", "parameters": {"MAPPED": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "C", "type_name": "AnyType"}, "FAILED": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "C", "type_name": "AnyType"}, "REPORTED": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "C", "type_name": "AnyType"}}},
  "READ": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ENTITY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FIELDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "KEYS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "C", "type_name": "TableType"}}},
  "READ_BY_ASSOCIATION": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ENTITY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ASSOCIATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FIELDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "KEYS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "C", "type_name": "TableType"}, "LINK": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "C", "type_name": "TableType"}}},
  "MODIFY": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ENTITY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "OPERATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FIELDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "SET_FIELDS": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "AUTO_FILL_CID": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "ROWS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "CREATE_BY_ASSOCIATION": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ENTITY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ASSOCIATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FIELDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "SET_FIELDS": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "AUTO_FILL_CID": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "ROWS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "EXECUTE": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ENTITY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ACTION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "AUTO_FILL_CID": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "ROWS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "C", "type_name": "TableType"}}},
  "COMMIT": {"visibility": "U", "is_class": "X", "parameters": {"SIMULATION": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}},
  "COMMIT_RESPONSE": {"visibility": "U", "is_class": "X", "parameters": {"BDEF": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FAILED": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "C", "type_name": "AnyType"}, "REPORTED": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "C", "type_name": "AnyType"}}},
  "ROLLBACK": {"visibility": "U", "is_class": "X", "parameters": {}},
  "MESSAGE_TEXT": {"visibility": "U", "is_class": "X", "parameters": {"TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "NUMBER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "V1": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "V2": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "V3": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "V4": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}},
  "EXCEPTION_TEXT": {"visibility": "U", "is_class": "X", "parameters": {"TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "EXCEPTION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined});}, "is_optional": " ", "parm_kind": "I", "type_name": "GenericObjectReferenceType"}}},
  "UUID": {"visibility": "U", "is_class": "X", "parameters": {"UUID": {"type": () => {return new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});}, "is_optional": " ", "parm_kind": "R", "type_name": "HexType"}}},
  "SQL_WRITE": {"visibility": "U", "is_class": "X", "parameters": {"OPERATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TABLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ROWS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}, "ROW": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "I", "type_name": "AnyType"}, "INDICATORS": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}},
  "ENUM_TEXT": {"visibility": "U", "is_class": "X", "parameters": {"TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "VALUE": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "SimpleType"}, "MEMBERS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "SQL_WRITE_TABLE": {"visibility": "U", "is_class": "X", "parameters": {"OPERATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TABLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ROWS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}, "ROW": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "I", "type_name": "AnyType"}}},
  "DESTINATION": {"visibility": "U", "is_class": "X", "exceptions": ["CX_HTTP_DEST_PROVIDER_ERROR"], "parameters": {"URL": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "BASE64_ENCODE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "HTTP_EXECUTE": {"visibility": "U", "is_class": "X", "exceptions": ["CX_WEB_HTTP_CLIENT_ERROR"], "parameters": {"METHOD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "BASE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "PATH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "QUERY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "DESTINATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "HEADERS": {"type": () => {return $t_enJhcF9lbWwuY2xhcy5tanM_1();}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}, "FORM": {"type": () => {return $t_enJhcF9lbWwuY2xhcy5tanM_1();}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}, "BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "BINARY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "XStringType"}, "TIMEOUT": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "STATUS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}, "REASON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "RESPONSE_HEADERS": {"type": () => {return $t_enJhcF9lbWwuY2xhcy5tanM_1();}, "is_optional": " ", "parm_kind": "E", "type_name": "TableType"}, "RESPONSE_BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "RESPONSE_BINARY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "XStringType"}}},
  "ODATA_OPEN": {"visibility": "U", "is_class": "X", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "VERSION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "BASE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "DESTINATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "ROOT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "CSRF": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}},
  "ODATA_KEY": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"PREDICATE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SOURCE": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}}},
  "ODATA_FILTER": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"EXPRESSION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "PROPERTY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "RANGE": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "ODATA_PAYLOAD": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SOURCE": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}, "PROPERTIES": {"type": () => {return abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");}, "is_optional": "X", "parm_kind": "I", "type_name": "TableType"}}},
  "ODATA_REQUEST": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "METHOD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "KEY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "TOP": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "SKIP": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "COUNT": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "NO_DATA": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "FILTER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "SELECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "ORDERBY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "PAYLOAD": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "IF_MATCH": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "TOTAL": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "is_optional": " ", "parm_kind": "E", "type_name": "Integer8Type"}}},
  "ODATA_FILL": {"visibility": "U", "is_class": "X", "exceptions": ["/IWBEP/CX_GATEWAY"], "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SET": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TARGET": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "C", "type_name": "DataType"}}},
  "JSON_SERIALIZE": {"visibility": "U", "is_class": "X", "parameters": {"JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "DataType"}, "MODE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "COMPRESS": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "NUMC_AS_STRING": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "TS_AS_ISO8601": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "HEX_AS_BASE64": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "FORMAT_OUTPUT": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "BOOLEANS": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "MAPPINGS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}},
  "JSON_DESERIALIZE": {"visibility": "U", "is_class": "X", "parameters": {"JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "MODE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "HEX_AS_BASE64": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "MAPPINGS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "C", "type_name": "DataType"}}},
  "JSON_TRANSFORM": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "JSON": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "KINDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "JSON_QUOTE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "CODEPAGE_CHECK": {"visibility": "U", "is_class": "X", "parameters": {"CODEPAGE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "CODEPAGE_OUT": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "XStringType"}, "CODEPAGE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SOURCE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "CODEPAGE_IN": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "CODEPAGE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SOURCE": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "XStringType"}}},
  "BASE64_ENCODE_X": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "DATA": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "XStringType"}}},
  "BASE64_DECODE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "XStringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "TEXT_ESCAPE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "FORMAT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "CHARS_RAW": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "VALUE": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CGenericType"}}},
  "CHAR_CODE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "CODE": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "I", "type_name": "IntegerType"}}},
  "GZIP": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "XStringType"}, "OPERATION": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SOURCE": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "XStringType"}}},
  "DIGEST": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "XStringType"}, "ALGORITHM": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "KEY": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "XStringType"}, "DATA": {"type": () => {return new abap.types.XString({qualifiedName: "XSTRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "XStringType"}}},
  "RANDOM_SEED": {"visibility": "U", "is_class": "X", "parameters": {"SEED": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "R", "type_name": "IntegerType"}}},
  "REGEX_CHECK": {"visibility": "U", "is_class": "X", "parameters": {"PATTERN": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FLAGS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "REGEX_FIND": {"visibility": "U", "is_class": "X", "parameters": {"PATTERN": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FLAGS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "START": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "I", "type_name": "IntegerType"}, "OFFSET": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}, "LENGTH": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}, "SUBMATCHES": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}}},
  "REGEX_REPLACE": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "PATTERN": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "FLAGS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "NEWTEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ALL": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "COUNT": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}}},
  "DATE_ADD": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Date({qualifiedName: "D"});}, "is_optional": " ", "parm_kind": "R", "type_name": "DateType"}, "DATE": {"type": () => {return new abap.types.Date({qualifiedName: "D"});}, "is_optional": " ", "parm_kind": "I", "type_name": "DateType"}, "YEARS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "MONTHS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "DAYS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}}},
  "MOMENT_ADD": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"});}, "is_optional": " ", "parm_kind": "R", "type_name": "PackedType"}, "MOMENT": {"type": () => {return new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"});}, "is_optional": " ", "parm_kind": "I", "type_name": "PackedType"}, "YEARS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "MONTHS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "DAYS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "SECONDS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}}},
  "UNIX_TIME": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "is_optional": " ", "parm_kind": "R", "type_name": "Integer8Type"}, "MOMENT": {"type": () => {return new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"});}, "is_optional": " ", "parm_kind": "I", "type_name": "PackedType"}}},
  "TSTMP_ADD": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});}, "is_optional": " ", "parm_kind": "R", "type_name": "PackedType"}, "TSTMP": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SECONDS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "TSTMP_DIFF": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});}, "is_optional": " ", "parm_kind": "R", "type_name": "PackedType"}, "TSTMP1": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TSTMP2": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "TSTMP_TO_UTCLONG": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.UTCLong();}, "is_optional": " ", "parm_kind": "R", "type_name": "UTCLongType"}, "TSTMP": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "UTCLONG_TO_TSTMP": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});}, "is_optional": " ", "parm_kind": "R", "type_name": "PackedType"}, "VALUE": {"type": () => {return new abap.types.UTCLong();}, "is_optional": " ", "parm_kind": "I", "type_name": "UTCLongType"}}},
  "UTCLONG_READ": {"visibility": "U", "is_class": "X", "parameters": {"RESULT": {"type": () => {return new abap.types.UTCLong();}, "is_optional": " ", "parm_kind": "R", "type_name": "UTCLongType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "NUMBER_GET": {"visibility": "U", "is_class": "X", "parameters": {"OBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SUBOBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "INTERVAL": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TOYEAR": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "QUANTITY": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "NUMBER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "RETURNCODE": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "E", "type_name": "CGenericType"}, "RETURNED": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}}},
  "NUMBER_CHECK": {"visibility": "U", "is_class": "X", "parameters": {"OBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SUBOBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "INTERVAL": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "TOYEAR": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "NUMBER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "RETURNCODE": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "E", "type_name": "CGenericType"}}},
  "BALI_SAVE": {"visibility": "U", "is_class": "X", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "OBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "SUBOBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "EXTERNAL_ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "EXPIRY_DATE": {"type": () => {return new abap.types.Date({qualifiedName: "D"});}, "is_optional": "X", "parm_kind": "I", "type_name": "DateType"}, "ITEMS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "BALI_QUERY": {"visibility": "U", "is_class": "X", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "OBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "SUBOBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "EXTERNAL_ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "USER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "START_TIME": {"type": () => {return new abap.types.UTCLong();}, "is_optional": "X", "parm_kind": "I", "type_name": "UTCLongType"}, "END_TIME": {"type": () => {return new abap.types.UTCLong();}, "is_optional": "X", "parm_kind": "I", "type_name": "UTCLongType"}, "MAX_COUNT": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "LOGS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}}},
  "BALI_ITEMS": {"visibility": "U", "is_class": "X", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "ITEMS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}}},
  "BALI_DELETE": {"visibility": "U", "is_class": "X", "parameters": {"HANDLE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "RTTI_DESCRIBE": {"visibility": "U", "is_class": "X", "parameters": {"DATA": {"type": () => {return new abap.types.Character(4);}, "is_optional": " ", "parm_kind": "I", "type_name": "AnyType"}, "KIND": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "TYPE_KIND": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "LENGTH": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}, "DECIMALS": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}, "NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}, "COMPONENTS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "E", "type_name": "StringType"}}},
  "CLASS_NAME": {"visibility": "U", "is_class": "X", "parameters": {"NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "OBJECT": {"type": () => {return new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined});}, "is_optional": " ", "parm_kind": "I", "type_name": "GenericObjectReferenceType"}}},
  "BGMC_SAVE": {"visibility": "U", "is_class": "X", "parameters": {"ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "OPERATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined});}, "is_optional": " ", "parm_kind": "I", "type_name": "GenericObjectReferenceType"}, "NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "CONTROLLED": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}}},
  "BGMC_STATE": {"visibility": "U", "is_class": "X", "parameters": {"STATE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "TX_PHASE": {"visibility": "U", "is_class": "X", "parameters": {"PHASE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}}},
  "MAIL_SEND": {"visibility": "U", "is_class": "X", "parameters": {"ID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "SENDER": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "REPLY_TO": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "SUBJECT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "RECIPIENTS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "PARTS": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "QUERY_DATA": {"visibility": "U", "is_class": "X", "parameters": {"DATA": {"type": () => {return abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}}},
  "QUERY_TOTAL": {"visibility": "U", "is_class": "X", "parameters": {"TOTAL": {"type": () => {return new abap.types.Integer8({qualifiedName: "INT8"});}, "is_optional": " ", "parm_kind": "I", "type_name": "Integer8Type"}}}};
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
  async begin(INPUT) {
    return zrap_eml.begin(INPUT);
  }
  static async begin(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let local = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.local) {local.set(INPUT.local);}
    if (INPUT === undefined || INPUT.local === undefined) {local = abap.builtin.abap_false;}
    let privileged = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.privileged) {privileged.set(INPUT.privileged);}
    if (INPUT === undefined || INPUT.privileged === undefined) {privileged = abap.builtin.abap_false;}
  }
  async end(INPUT) {
    return zrap_eml.end(INPUT);
  }
  static async end(INPUT) {
    let mapped = new abap.types.Character(4);
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let failed = new abap.types.Character(4);
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = new abap.types.Character(4);
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
  }
  async read(INPUT) {
    return zrap_eml.read(INPUT);
  }
  static async read(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let entity = INPUT?.entity;
    if (entity?.getQualifiedName === undefined || entity.getQualifiedName() !== "STRING") { entity = undefined; }
    if (entity === undefined) { entity = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.entity); }
    let fields = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.fields) {fields.set(INPUT.fields);}
    let keys = INPUT?.keys;
    let result = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.result) {result = INPUT.result;}
  }
  async read_by_association(INPUT) {
    return zrap_eml.read_by_association(INPUT);
  }
  static async read_by_association(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let entity = INPUT?.entity;
    if (entity?.getQualifiedName === undefined || entity.getQualifiedName() !== "STRING") { entity = undefined; }
    if (entity === undefined) { entity = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.entity); }
    let association = INPUT?.association;
    if (association?.getQualifiedName === undefined || association.getQualifiedName() !== "STRING") { association = undefined; }
    if (association === undefined) { association = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.association); }
    let fields = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.fields) {fields.set(INPUT.fields);}
    let keys = INPUT?.keys;
    let result = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let link = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.link) {link = INPUT.link;}
  }
  async modify(INPUT) {
    return zrap_eml.modify(INPUT);
  }
  static async modify(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let entity = INPUT?.entity;
    if (entity?.getQualifiedName === undefined || entity.getQualifiedName() !== "STRING") { entity = undefined; }
    if (entity === undefined) { entity = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.entity); }
    let operation = INPUT?.operation;
    if (operation?.getQualifiedName === undefined || operation.getQualifiedName() !== "STRING") { operation = undefined; }
    if (operation === undefined) { operation = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.operation); }
    let fields = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.fields) {fields.set(INPUT.fields);}
    let set_fields = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.set_fields) {set_fields.set(INPUT.set_fields);}
    if (INPUT === undefined || INPUT.set_fields === undefined) {set_fields = abap.builtin.abap_false;}
    let auto_fill_cid = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.auto_fill_cid) {auto_fill_cid.set(INPUT.auto_fill_cid);}
    if (INPUT === undefined || INPUT.auto_fill_cid === undefined) {auto_fill_cid = abap.builtin.abap_false;}
    let rows = INPUT?.rows;
  }
  async create_by_association(INPUT) {
    return zrap_eml.create_by_association(INPUT);
  }
  static async create_by_association(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let entity = INPUT?.entity;
    if (entity?.getQualifiedName === undefined || entity.getQualifiedName() !== "STRING") { entity = undefined; }
    if (entity === undefined) { entity = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.entity); }
    let association = INPUT?.association;
    if (association?.getQualifiedName === undefined || association.getQualifiedName() !== "STRING") { association = undefined; }
    if (association === undefined) { association = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.association); }
    let fields = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.fields) {fields.set(INPUT.fields);}
    let set_fields = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.set_fields) {set_fields.set(INPUT.set_fields);}
    if (INPUT === undefined || INPUT.set_fields === undefined) {set_fields = abap.builtin.abap_false;}
    let auto_fill_cid = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.auto_fill_cid) {auto_fill_cid.set(INPUT.auto_fill_cid);}
    if (INPUT === undefined || INPUT.auto_fill_cid === undefined) {auto_fill_cid = abap.builtin.abap_false;}
    let rows = INPUT?.rows;
  }
  async execute(INPUT) {
    return zrap_eml.execute(INPUT);
  }
  static async execute(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let entity = INPUT?.entity;
    if (entity?.getQualifiedName === undefined || entity.getQualifiedName() !== "STRING") { entity = undefined; }
    if (entity === undefined) { entity = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.entity); }
    let action = INPUT?.action;
    if (action?.getQualifiedName === undefined || action.getQualifiedName() !== "STRING") { action = undefined; }
    if (action === undefined) { action = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.action); }
    let auto_fill_cid = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.auto_fill_cid) {auto_fill_cid.set(INPUT.auto_fill_cid);}
    if (INPUT === undefined || INPUT.auto_fill_cid === undefined) {auto_fill_cid = abap.builtin.abap_false;}
    let rows = INPUT?.rows;
    let result = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.result) {result = INPUT.result;}
  }
  async commit(INPUT) {
    return zrap_eml.commit(INPUT);
  }
  static async commit(INPUT) {
    let simulation = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.simulation) {simulation.set(INPUT.simulation);}
    if (INPUT === undefined || INPUT.simulation === undefined) {simulation = abap.builtin.abap_false;}
  }
  async commit_response(INPUT) {
    return zrap_eml.commit_response(INPUT);
  }
  static async commit_response(INPUT) {
    let bdef = INPUT?.bdef;
    if (bdef?.getQualifiedName === undefined || bdef.getQualifiedName() !== "STRING") { bdef = undefined; }
    if (bdef === undefined) { bdef = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.bdef); }
    let failed = new abap.types.Character(4);
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = new abap.types.Character(4);
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
  }
  async rollback() {
    return zrap_eml.rollback();
  }
  static async rollback() {
  }
  async message_text(INPUT) {
    return zrap_eml.message_text(INPUT);
  }
  static async message_text(INPUT) {
    let text = new abap.types.String({qualifiedName: "STRING"});
    let id = INPUT?.id;
    if (id?.getQualifiedName === undefined || id.getQualifiedName() !== "STRING") { id = undefined; }
    if (id === undefined) { id = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.id); }
    let number = INPUT?.number;
    if (number?.getQualifiedName === undefined || number.getQualifiedName() !== "STRING") { number = undefined; }
    if (number === undefined) { number = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.number); }
    let v1 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.v1) {v1.set(INPUT.v1);}
    let v2 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.v2) {v2.set(INPUT.v2);}
    let v3 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.v3) {v3.set(INPUT.v3);}
    let v4 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.v4) {v4.set(INPUT.v4);}
    text.set(new abap.types.String().set(`${abap.templateFormatting(id)} ${abap.templateFormatting(number)}`));
    return text;
  }
  async exception_text(INPUT) {
    return zrap_eml.exception_text(INPUT);
  }
  static async exception_text(INPUT) {
    let text = new abap.types.String({qualifiedName: "STRING"});
    let exception = INPUT?.exception;
    if (exception === undefined) { exception = new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined}).set(INPUT.exception); }
    return text;
  }
  async uuid(INPUT) {
    return zrap_eml.uuid(INPUT);
  }
  static async uuid(INPUT) {
    let uuid = new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});
    return uuid;
  }
  async sql_write(INPUT) {
    return zrap_eml.sql_write(INPUT);
  }
  static async sql_write(INPUT) {
    let operation = INPUT?.operation;
    if (operation?.getQualifiedName === undefined || operation.getQualifiedName() !== "STRING") { operation = undefined; }
    if (operation === undefined) { operation = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.operation); }
    let table = INPUT?.table;
    if (table?.getQualifiedName === undefined || table.getQualifiedName() !== "STRING") { table = undefined; }
    if (table === undefined) { table = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.table); }
    let rows = INPUT?.rows || abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    let row = INPUT?.row || new abap.types.Character(4);
    let indicators = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.indicators) {indicators.set(INPUT.indicators);}
    if (INPUT === undefined || INPUT.indicators === undefined) {indicators = abap.builtin.abap_false;}
  }
  async sql_write_table(INPUT) {
    return zrap_eml.sql_write_table(INPUT);
  }
  static async sql_write_table(INPUT) {
    let operation = INPUT?.operation;
    if (operation?.getQualifiedName === undefined || operation.getQualifiedName() !== "STRING") { operation = undefined; }
    if (operation === undefined) { operation = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.operation); }
    let table = INPUT?.table;
    if (table?.getQualifiedName === undefined || table.getQualifiedName() !== "STRING") { table = undefined; }
    if (table === undefined) { table = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.table); }
    let rows = INPUT?.rows || abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    let row = INPUT?.row || new abap.types.Character(4);
  }
  async enum_text(INPUT) {
    return zrap_eml.enum_text(INPUT);
  }
  static async enum_text(INPUT) {
    let text = new abap.types.String({qualifiedName: "STRING"});
    let value = INPUT?.value;
    let members = INPUT?.members;
    if (members?.getQualifiedName === undefined || members.getQualifiedName() !== "STRING") { members = undefined; }
    if (members === undefined) { members = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.members); }
    return text;
  }
  async destination(INPUT) {
    return zrap_eml.destination(INPUT);
  }
  static async destination(INPUT) {
    let url = new abap.types.String({qualifiedName: "STRING"});
    let name = INPUT?.name;
    if (name?.getQualifiedName === undefined || name.getQualifiedName() !== "STRING") { name = undefined; }
    if (name === undefined) { name = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.name); }
    return url;
  }
  async base64_encode(INPUT) {
    return zrap_eml.base64_encode(INPUT);
  }
  static async base64_encode(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    return result;
  }
  async http_execute(INPUT) {
    return zrap_eml.http_execute(INPUT);
  }
  static async http_execute(INPUT) {
    let method = INPUT?.method;
    if (method?.getQualifiedName === undefined || method.getQualifiedName() !== "STRING") { method = undefined; }
    if (method === undefined) { method = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.method); }
    let base = INPUT?.base;
    if (base?.getQualifiedName === undefined || base.getQualifiedName() !== "STRING") { base = undefined; }
    if (base === undefined) { base = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.base); }
    let path = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.path) {path.set(INPUT.path);}
    let query = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.query) {query.set(INPUT.query);}
    let destination = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.destination) {destination.set(INPUT.destination);}
    let headers = $t_enJhcF9lbWwuY2xhcy5tanM_1();
    if (INPUT && INPUT.headers) {headers.set(INPUT.headers);}
    let form = $t_enJhcF9lbWwuY2xhcy5tanM_1();
    if (INPUT && INPUT.form) {form.set(INPUT.form);}
    let body = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.body) {body.set(INPUT.body);}
    let binary = new abap.types.XString({qualifiedName: "XSTRING"});
    if (INPUT && INPUT.binary) {binary.set(INPUT.binary);}
    let timeout = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.timeout) {timeout.set(INPUT.timeout);}
    if (INPUT === undefined || INPUT.timeout === undefined) {timeout = abap.IntegerFactory.get(0);}
    let status = INPUT?.status || new abap.types.Integer({qualifiedName: "I"});
    let reason = INPUT?.reason || new abap.types.String({qualifiedName: "STRING"});
    let response_headers = INPUT?.response_headers || $t_enJhcF9lbWwuY2xhcy5tanM_1();
    let response_body = INPUT?.response_body || new abap.types.String({qualifiedName: "STRING"});
    let response_binary = INPUT?.response_binary || new abap.types.XString({qualifiedName: "XSTRING"});
  }
  async odata_open(INPUT) {
    return zrap_eml.odata_open(INPUT);
  }
  static async odata_open(INPUT) {
    let handle = new abap.types.String({qualifiedName: "STRING"});
    let version = INPUT?.version;
    if (version?.getQualifiedName === undefined || version.getQualifiedName() !== "STRING") { version = undefined; }
    if (version === undefined) { version = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.version); }
    let base = INPUT?.base;
    if (base?.getQualifiedName === undefined || base.getQualifiedName() !== "STRING") { base = undefined; }
    if (base === undefined) { base = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.base); }
    let destination = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.destination) {destination.set(INPUT.destination);}
    let root = INPUT?.root;
    if (root?.getQualifiedName === undefined || root.getQualifiedName() !== "STRING") { root = undefined; }
    if (root === undefined) { root = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.root); }
    let csrf = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.csrf) {csrf.set(INPUT.csrf);}
    if (INPUT === undefined || INPUT.csrf === undefined) {csrf = abap.builtin.abap_true;}
    return handle;
  }
  async odata_key(INPUT) {
    return zrap_eml.odata_key(INPUT);
  }
  static async odata_key(INPUT) {
    let predicate = new abap.types.String({qualifiedName: "STRING"});
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let source = INPUT?.source;
    return predicate;
  }
  async odata_filter(INPUT) {
    return zrap_eml.odata_filter(INPUT);
  }
  static async odata_filter(INPUT) {
    let expression = new abap.types.String({qualifiedName: "STRING"});
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let property = INPUT?.property;
    if (property?.getQualifiedName === undefined || property.getQualifiedName() !== "STRING") { property = undefined; }
    if (property === undefined) { property = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.property); }
    let range = INPUT?.range;
    return expression;
  }
  async odata_payload(INPUT) {
    return zrap_eml.odata_payload(INPUT);
  }
  static async odata_payload(INPUT) {
    let json = new abap.types.String({qualifiedName: "STRING"});
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let source = INPUT?.source;
    let properties = abap.types.TableFactory.construct(new abap.types.String({qualifiedName: "/IWBEP/IF_CP_RUNTIME_TYPES=>TY_PROPERTY_PATH"}), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "/iwbep/if_cp_runtime_types=>ty_t_property_path");
    if (INPUT && INPUT.properties) {properties.set(INPUT.properties);}
    return json;
  }
  async odata_request(INPUT) {
    return zrap_eml.odata_request(INPUT);
  }
  static async odata_request(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let method = INPUT?.method;
    if (method?.getQualifiedName === undefined || method.getQualifiedName() !== "STRING") { method = undefined; }
    if (method === undefined) { method = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.method); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let key = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.key) {key.set(INPUT.key);}
    let top = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.top) {top.set(INPUT.top);}
    if (INPUT === undefined || INPUT.top === undefined) {top = abap.IntegerFactory.get(-1);}
    let skip = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.skip) {skip.set(INPUT.skip);}
    if (INPUT === undefined || INPUT.skip === undefined) {skip = abap.IntegerFactory.get(0);}
    let count = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.count) {count.set(INPUT.count);}
    if (INPUT === undefined || INPUT.count === undefined) {count = abap.builtin.abap_false;}
    let no_data = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.no_data) {no_data.set(INPUT.no_data);}
    if (INPUT === undefined || INPUT.no_data === undefined) {no_data = abap.builtin.abap_false;}
    let filter = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.filter) {filter.set(INPUT.filter);}
    let select = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.select) {select.set(INPUT.select);}
    let orderby = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.orderby) {orderby.set(INPUT.orderby);}
    let payload = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.payload) {payload.set(INPUT.payload);}
    let if_match = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.if_match) {if_match.set(INPUT.if_match);}
    let json = INPUT?.json || new abap.types.String({qualifiedName: "STRING"});
    let total = INPUT?.total || new abap.types.Integer8({qualifiedName: "INT8"});
  }
  async odata_fill(INPUT) {
    return zrap_eml.odata_fill(INPUT);
  }
  static async odata_fill(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let set = INPUT?.set;
    if (set?.getQualifiedName === undefined || set.getQualifiedName() !== "STRING") { set = undefined; }
    if (set === undefined) { set = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.set); }
    let json = INPUT?.json;
    if (json?.getQualifiedName === undefined || json.getQualifiedName() !== "STRING") { json = undefined; }
    if (json === undefined) { json = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.json); }
    let target = new abap.types.Character(4);
    if (INPUT && INPUT.target) {target = INPUT.target;}
  }
  async json_serialize(INPUT) {
    return zrap_eml.json_serialize(INPUT);
  }
  static async json_serialize(INPUT) {
    let json = new abap.types.String({qualifiedName: "STRING"});
    let data = INPUT?.data;
    let mode = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.mode) {mode.set(INPUT.mode);}
    let compress = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.compress) {compress.set(INPUT.compress);}
    if (INPUT === undefined || INPUT.compress === undefined) {compress = abap.builtin.abap_false;}
    let numc_as_string = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.numc_as_string) {numc_as_string.set(INPUT.numc_as_string);}
    if (INPUT === undefined || INPUT.numc_as_string === undefined) {numc_as_string = abap.builtin.abap_false;}
    let ts_as_iso8601 = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.ts_as_iso8601) {ts_as_iso8601.set(INPUT.ts_as_iso8601);}
    if (INPUT === undefined || INPUT.ts_as_iso8601 === undefined) {ts_as_iso8601 = abap.builtin.abap_false;}
    let hex_as_base64 = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.hex_as_base64) {hex_as_base64.set(INPUT.hex_as_base64);}
    if (INPUT === undefined || INPUT.hex_as_base64 === undefined) {hex_as_base64 = abap.builtin.abap_true;}
    let format_output = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.format_output) {format_output.set(INPUT.format_output);}
    if (INPUT === undefined || INPUT.format_output === undefined) {format_output = abap.builtin.abap_false;}
    let booleans = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.booleans) {booleans.set(INPUT.booleans);}
    if (INPUT === undefined || INPUT.booleans === undefined) {booleans = abap.builtin.abap_false;}
    let mappings = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.mappings) {mappings.set(INPUT.mappings);}
    return json;
  }
  async json_deserialize(INPUT) {
    return zrap_eml.json_deserialize(INPUT);
  }
  static async json_deserialize(INPUT) {
    let json = INPUT?.json;
    if (json?.getQualifiedName === undefined || json.getQualifiedName() !== "STRING") { json = undefined; }
    if (json === undefined) { json = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.json); }
    let mode = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.mode) {mode.set(INPUT.mode);}
    let hex_as_base64 = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.hex_as_base64) {hex_as_base64.set(INPUT.hex_as_base64);}
    if (INPUT === undefined || INPUT.hex_as_base64 === undefined) {hex_as_base64 = abap.builtin.abap_true;}
    let mappings = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.mappings) {mappings.set(INPUT.mappings);}
    let data = new abap.types.Character(4);
    if (INPUT && INPUT.data) {data = INPUT.data;}
  }
  async json_transform(INPUT) {
    return zrap_eml.json_transform(INPUT);
  }
  static async json_transform(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let json = INPUT?.json;
    if (json?.getQualifiedName === undefined || json.getQualifiedName() !== "STRING") { json = undefined; }
    if (json === undefined) { json = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.json); }
    let kinds = INPUT?.kinds;
    if (kinds?.getQualifiedName === undefined || kinds.getQualifiedName() !== "STRING") { kinds = undefined; }
    if (kinds === undefined) { kinds = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.kinds); }
    return result;
  }
  async json_quote(INPUT) {
    return zrap_eml.json_quote(INPUT);
  }
  static async json_quote(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    return result;
  }
  async codepage_check(INPUT) {
    return zrap_eml.codepage_check(INPUT);
  }
  static async codepage_check(INPUT) {
    let codepage = INPUT?.codepage;
    if (codepage?.getQualifiedName === undefined || codepage.getQualifiedName() !== "STRING") { codepage = undefined; }
    if (codepage === undefined) { codepage = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.codepage); }
  }
  async codepage_out(INPUT) {
    return zrap_eml.codepage_out(INPUT);
  }
  static async codepage_out(INPUT) {
    let result = new abap.types.XString({qualifiedName: "XSTRING"});
    let codepage = INPUT?.codepage;
    if (codepage?.getQualifiedName === undefined || codepage.getQualifiedName() !== "STRING") { codepage = undefined; }
    if (codepage === undefined) { codepage = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.codepage); }
    let source = INPUT?.source;
    if (source?.getQualifiedName === undefined || source.getQualifiedName() !== "STRING") { source = undefined; }
    if (source === undefined) { source = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.source); }
    return result;
  }
  async codepage_in(INPUT) {
    return zrap_eml.codepage_in(INPUT);
  }
  static async codepage_in(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let codepage = INPUT?.codepage;
    if (codepage?.getQualifiedName === undefined || codepage.getQualifiedName() !== "STRING") { codepage = undefined; }
    if (codepage === undefined) { codepage = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.codepage); }
    let source = INPUT?.source;
    if (source?.getQualifiedName === undefined || source.getQualifiedName() !== "XSTRING") { source = undefined; }
    if (source === undefined) { source = new abap.types.XString({qualifiedName: "XSTRING"}).set(INPUT.source); }
    return result;
  }
  async base64_encode_x(INPUT) {
    return zrap_eml.base64_encode_x(INPUT);
  }
  static async base64_encode_x(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let data = INPUT?.data;
    if (data?.getQualifiedName === undefined || data.getQualifiedName() !== "XSTRING") { data = undefined; }
    if (data === undefined) { data = new abap.types.XString({qualifiedName: "XSTRING"}).set(INPUT.data); }
    return result;
  }
  async base64_decode(INPUT) {
    return zrap_eml.base64_decode(INPUT);
  }
  static async base64_decode(INPUT) {
    let result = new abap.types.XString({qualifiedName: "XSTRING"});
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    return result;
  }
  async text_escape(INPUT) {
    return zrap_eml.text_escape(INPUT);
  }
  static async text_escape(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let format = INPUT?.format;
    if (format?.getQualifiedName === undefined || format.getQualifiedName() !== "STRING") { format = undefined; }
    if (format === undefined) { format = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.format); }
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    return result;
  }
  async chars_raw(INPUT) {
    return zrap_eml.chars_raw(INPUT);
  }
  static async chars_raw(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let value = INPUT?.value;
    return result;
  }
  async char_code(INPUT) {
    return zrap_eml.char_code(INPUT);
  }
  static async char_code(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let code = INPUT?.code;
    if (code?.getQualifiedName === undefined || code.getQualifiedName() !== "I") { code = undefined; }
    if (code === undefined) { code = new abap.types.Integer({qualifiedName: "I"}).set(INPUT.code); }
    return result;
  }
  async gzip(INPUT) {
    return zrap_eml.gzip(INPUT);
  }
  static async gzip(INPUT) {
    let result = new abap.types.XString({qualifiedName: "XSTRING"});
    let operation = INPUT?.operation;
    if (operation?.getQualifiedName === undefined || operation.getQualifiedName() !== "STRING") { operation = undefined; }
    if (operation === undefined) { operation = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.operation); }
    let source = INPUT?.source;
    if (source?.getQualifiedName === undefined || source.getQualifiedName() !== "XSTRING") { source = undefined; }
    if (source === undefined) { source = new abap.types.XString({qualifiedName: "XSTRING"}).set(INPUT.source); }
    return result;
  }
  async digest(INPUT) {
    return zrap_eml.digest(INPUT);
  }
  static async digest(INPUT) {
    let result = new abap.types.XString({qualifiedName: "XSTRING"});
    let algorithm = INPUT?.algorithm;
    if (algorithm?.getQualifiedName === undefined || algorithm.getQualifiedName() !== "STRING") { algorithm = undefined; }
    if (algorithm === undefined) { algorithm = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.algorithm); }
    let key = new abap.types.XString({qualifiedName: "XSTRING"});
    if (INPUT && INPUT.key) {key.set(INPUT.key);}
    let data = INPUT?.data;
    if (data?.getQualifiedName === undefined || data.getQualifiedName() !== "XSTRING") { data = undefined; }
    if (data === undefined) { data = new abap.types.XString({qualifiedName: "XSTRING"}).set(INPUT.data); }
    return result;
  }
  async random_seed(INPUT) {
    return zrap_eml.random_seed(INPUT);
  }
  static async random_seed(INPUT) {
    let seed = new abap.types.Integer({qualifiedName: "I"});
    return seed;
  }
  async regex_check(INPUT) {
    return zrap_eml.regex_check(INPUT);
  }
  static async regex_check(INPUT) {
    let pattern = INPUT?.pattern;
    if (pattern?.getQualifiedName === undefined || pattern.getQualifiedName() !== "STRING") { pattern = undefined; }
    if (pattern === undefined) { pattern = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.pattern); }
    let flags = INPUT?.flags;
    if (flags?.getQualifiedName === undefined || flags.getQualifiedName() !== "STRING") { flags = undefined; }
    if (flags === undefined) { flags = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.flags); }
  }
  async regex_find(INPUT) {
    return zrap_eml.regex_find(INPUT);
  }
  static async regex_find(INPUT) {
    let pattern = INPUT?.pattern;
    if (pattern?.getQualifiedName === undefined || pattern.getQualifiedName() !== "STRING") { pattern = undefined; }
    if (pattern === undefined) { pattern = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.pattern); }
    let flags = INPUT?.flags;
    if (flags?.getQualifiedName === undefined || flags.getQualifiedName() !== "STRING") { flags = undefined; }
    if (flags === undefined) { flags = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.flags); }
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    let start = INPUT?.start;
    if (start?.getQualifiedName === undefined || start.getQualifiedName() !== "I") { start = undefined; }
    if (start === undefined) { start = new abap.types.Integer({qualifiedName: "I"}).set(INPUT.start); }
    let offset = INPUT?.offset || new abap.types.Integer({qualifiedName: "I"});
    let length = INPUT?.length || new abap.types.Integer({qualifiedName: "I"});
    let submatches = INPUT?.submatches || new abap.types.String({qualifiedName: "STRING"});
  }
  async regex_replace(INPUT) {
    return zrap_eml.regex_replace(INPUT);
  }
  static async regex_replace(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let pattern = INPUT?.pattern;
    if (pattern?.getQualifiedName === undefined || pattern.getQualifiedName() !== "STRING") { pattern = undefined; }
    if (pattern === undefined) { pattern = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.pattern); }
    let flags = INPUT?.flags;
    if (flags?.getQualifiedName === undefined || flags.getQualifiedName() !== "STRING") { flags = undefined; }
    if (flags === undefined) { flags = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.flags); }
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    let newtext = INPUT?.newtext;
    if (newtext?.getQualifiedName === undefined || newtext.getQualifiedName() !== "STRING") { newtext = undefined; }
    if (newtext === undefined) { newtext = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.newtext); }
    let all = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.all) {all.set(INPUT.all);}
    if (INPUT === undefined || INPUT.all === undefined) {all = abap.builtin.abap_false;}
    let count = INPUT?.count || new abap.types.Integer({qualifiedName: "I"});
    return result;
  }
  async date_add(INPUT) {
    return zrap_eml.date_add(INPUT);
  }
  static async date_add(INPUT) {
    let result = new abap.types.Date({qualifiedName: "D"});
    let date = INPUT?.date;
    if (date?.getQualifiedName === undefined || date.getQualifiedName() !== "D") { date = undefined; }
    if (date === undefined) { date = new abap.types.Date({qualifiedName: "D"}).set(INPUT.date); }
    let years = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.years) {years.set(INPUT.years);}
    if (INPUT === undefined || INPUT.years === undefined) {years = abap.IntegerFactory.get(0);}
    let months = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.months) {months.set(INPUT.months);}
    if (INPUT === undefined || INPUT.months === undefined) {months = abap.IntegerFactory.get(0);}
    let days = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.days) {days.set(INPUT.days);}
    if (INPUT === undefined || INPUT.days === undefined) {days = abap.IntegerFactory.get(0);}
    return result;
  }
  async moment_add(INPUT) {
    return zrap_eml.moment_add(INPUT);
  }
  static async moment_add(INPUT) {
    let result = new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"});
    let moment = INPUT?.moment;
    if (moment?.getQualifiedName === undefined || moment.getQualifiedName() !== "TIMESTAMP") { moment = undefined; }
    if (moment === undefined) { moment = new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"}).set(INPUT.moment); }
    let years = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.years) {years.set(INPUT.years);}
    if (INPUT === undefined || INPUT.years === undefined) {years = abap.IntegerFactory.get(0);}
    let months = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.months) {months.set(INPUT.months);}
    if (INPUT === undefined || INPUT.months === undefined) {months = abap.IntegerFactory.get(0);}
    let days = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.days) {days.set(INPUT.days);}
    if (INPUT === undefined || INPUT.days === undefined) {days = abap.IntegerFactory.get(0);}
    let seconds = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.seconds) {seconds.set(INPUT.seconds);}
    if (INPUT === undefined || INPUT.seconds === undefined) {seconds = abap.IntegerFactory.get(0);}
    return result;
  }
  async unix_time(INPUT) {
    return zrap_eml.unix_time(INPUT);
  }
  static async unix_time(INPUT) {
    let result = new abap.types.Integer8({qualifiedName: "INT8"});
    let moment = INPUT?.moment;
    if (moment?.getQualifiedName === undefined || moment.getQualifiedName() !== "TIMESTAMP") { moment = undefined; }
    if (moment === undefined) { moment = new abap.types.Packed({length: 8, decimals: 0, qualifiedName: "TIMESTAMP"}).set(INPUT.moment); }
    return result;
  }
  async tstmp_add(INPUT) {
    return zrap_eml.tstmp_add(INPUT);
  }
  static async tstmp_add(INPUT) {
    let result = new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});
    let tstmp = INPUT?.tstmp;
    if (tstmp?.getQualifiedName === undefined || tstmp.getQualifiedName() !== "STRING") { tstmp = undefined; }
    if (tstmp === undefined) { tstmp = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.tstmp); }
    let seconds = INPUT?.seconds;
    if (seconds?.getQualifiedName === undefined || seconds.getQualifiedName() !== "STRING") { seconds = undefined; }
    if (seconds === undefined) { seconds = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.seconds); }
    return result;
  }
  async tstmp_diff(INPUT) {
    return zrap_eml.tstmp_diff(INPUT);
  }
  static async tstmp_diff(INPUT) {
    let result = new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});
    let tstmp1 = INPUT?.tstmp1;
    if (tstmp1?.getQualifiedName === undefined || tstmp1.getQualifiedName() !== "STRING") { tstmp1 = undefined; }
    if (tstmp1 === undefined) { tstmp1 = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.tstmp1); }
    let tstmp2 = INPUT?.tstmp2;
    if (tstmp2?.getQualifiedName === undefined || tstmp2.getQualifiedName() !== "STRING") { tstmp2 = undefined; }
    if (tstmp2 === undefined) { tstmp2 = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.tstmp2); }
    return result;
  }
  async tstmp_to_utclong(INPUT) {
    return zrap_eml.tstmp_to_utclong(INPUT);
  }
  static async tstmp_to_utclong(INPUT) {
    let result = new abap.types.UTCLong();
    let tstmp = INPUT?.tstmp;
    if (tstmp?.getQualifiedName === undefined || tstmp.getQualifiedName() !== "STRING") { tstmp = undefined; }
    if (tstmp === undefined) { tstmp = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.tstmp); }
    return result;
  }
  async utclong_to_tstmp(INPUT) {
    return zrap_eml.utclong_to_tstmp(INPUT);
  }
  static async utclong_to_tstmp(INPUT) {
    let result = new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "TIMESTAMPL"});
    let value = INPUT?.value;
    if (value === undefined) { value = new abap.types.UTCLong().set(INPUT.value); }
    return result;
  }
  async utclong_read(INPUT) {
    return zrap_eml.utclong_read(INPUT);
  }
  static async utclong_read(INPUT) {
    let result = new abap.types.UTCLong();
    let text = INPUT?.text;
    if (text?.getQualifiedName === undefined || text.getQualifiedName() !== "STRING") { text = undefined; }
    if (text === undefined) { text = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.text); }
    return result;
  }
  async number_get(INPUT) {
    return zrap_eml.number_get(INPUT);
  }
  static async number_get(INPUT) {
    let object = INPUT?.object;
    if (object?.getQualifiedName === undefined || object.getQualifiedName() !== "STRING") { object = undefined; }
    if (object === undefined) { object = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.object); }
    let subobject = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let interval = INPUT?.interval;
    if (interval?.getQualifiedName === undefined || interval.getQualifiedName() !== "STRING") { interval = undefined; }
    if (interval === undefined) { interval = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.interval); }
    let toyear = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.toyear) {toyear.set(INPUT.toyear);}
    let quantity = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.quantity) {quantity.set(INPUT.quantity);}
    if (INPUT === undefined || INPUT.quantity === undefined) {quantity = abap.IntegerFactory.get(1);}
    let number = INPUT?.number || new abap.types.String({qualifiedName: "STRING"});
    let returncode = INPUT?.returncode || new abap.types.Character();
    let returned = INPUT?.returned || new abap.types.Integer({qualifiedName: "I"});
  }
  async number_check(INPUT) {
    return zrap_eml.number_check(INPUT);
  }
  static async number_check(INPUT) {
    let object = INPUT?.object;
    if (object?.getQualifiedName === undefined || object.getQualifiedName() !== "STRING") { object = undefined; }
    if (object === undefined) { object = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.object); }
    let subobject = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let interval = INPUT?.interval;
    if (interval?.getQualifiedName === undefined || interval.getQualifiedName() !== "STRING") { interval = undefined; }
    if (interval === undefined) { interval = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.interval); }
    let toyear = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.toyear) {toyear.set(INPUT.toyear);}
    let number = INPUT?.number;
    if (number?.getQualifiedName === undefined || number.getQualifiedName() !== "STRING") { number = undefined; }
    if (number === undefined) { number = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.number); }
    let returncode = INPUT?.returncode || new abap.types.Character();
  }
  async bali_save(INPUT) {
    return zrap_eml.bali_save(INPUT);
  }
  static async bali_save(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let object = INPUT?.object;
    if (object?.getQualifiedName === undefined || object.getQualifiedName() !== "STRING") { object = undefined; }
    if (object === undefined) { object = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.object); }
    let subobject = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let external_id = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.external_id) {external_id.set(INPUT.external_id);}
    let expiry_date = new abap.types.Date({qualifiedName: "D"});
    if (INPUT && INPUT.expiry_date) {expiry_date.set(INPUT.expiry_date);}
    let items = INPUT?.items;
  }
  async bali_query(INPUT) {
    return zrap_eml.bali_query(INPUT);
  }
  static async bali_query(INPUT) {
    let handle = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.handle) {handle.set(INPUT.handle);}
    let object = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.object) {object.set(INPUT.object);}
    let subobject = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let external_id = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.external_id) {external_id.set(INPUT.external_id);}
    let user = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.user) {user.set(INPUT.user);}
    let start_time = new abap.types.UTCLong();
    if (INPUT && INPUT.start_time) {start_time.set(INPUT.start_time);}
    let end_time = new abap.types.UTCLong();
    if (INPUT && INPUT.end_time) {end_time.set(INPUT.end_time);}
    let max_count = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.max_count) {max_count.set(INPUT.max_count);}
    if (INPUT === undefined || INPUT.max_count === undefined) {max_count = abap.IntegerFactory.get(0);}
    let logs = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.logs) {logs = INPUT.logs;}
  }
  async bali_items(INPUT) {
    return zrap_eml.bali_items(INPUT);
  }
  static async bali_items(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
    let items = abap.types.TableFactory.construct(new abap.types.Character(4), {"withHeader":false,"keyType":"USER"});
    if (INPUT && INPUT.items) {items = INPUT.items;}
  }
  async bali_delete(INPUT) {
    return zrap_eml.bali_delete(INPUT);
  }
  static async bali_delete(INPUT) {
    let handle = INPUT?.handle;
    if (handle?.getQualifiedName === undefined || handle.getQualifiedName() !== "STRING") { handle = undefined; }
    if (handle === undefined) { handle = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.handle); }
  }
  async rtti_describe(INPUT) {
    return zrap_eml.rtti_describe(INPUT);
  }
  static async rtti_describe(INPUT) {
    let data = INPUT?.data;
    let kind = INPUT?.kind || new abap.types.String({qualifiedName: "STRING"});
    let type_kind = INPUT?.type_kind || new abap.types.String({qualifiedName: "STRING"});
    let length = INPUT?.length || new abap.types.Integer({qualifiedName: "I"});
    let decimals = INPUT?.decimals || new abap.types.Integer({qualifiedName: "I"});
    let name = INPUT?.name || new abap.types.String({qualifiedName: "STRING"});
    let components = INPUT?.components || new abap.types.String({qualifiedName: "STRING"});
  }
  async class_name(INPUT) {
    return zrap_eml.class_name(INPUT);
  }
  static async class_name(INPUT) {
    let name = new abap.types.String({qualifiedName: "STRING"});
    let object = INPUT?.object;
    if (object === undefined) { object = new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined}).set(INPUT.object); }
    return name;
  }
  async bgmc_save(INPUT) {
    return zrap_eml.bgmc_save(INPUT);
  }
  static async bgmc_save(INPUT) {
    let id = new abap.types.String({qualifiedName: "STRING"});
    let operation = INPUT?.operation;
    if (operation === undefined) { operation = new abap.types.ABAPObject({qualifiedName: undefined, RTTIName: undefined}).set(INPUT.operation); }
    let name = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.name) {name.set(INPUT.name);}
    let controlled = INPUT?.controlled;
    if (controlled?.getQualifiedName === undefined || controlled.getQualifiedName() !== "ABAP_BOOL") { controlled = undefined; }
    if (controlled === undefined) { controlled = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"}).set(INPUT.controlled); }
    return id;
  }
  async bgmc_state(INPUT) {
    return zrap_eml.bgmc_state(INPUT);
  }
  static async bgmc_state(INPUT) {
    let state = new abap.types.String({qualifiedName: "STRING"});
    let id = INPUT?.id;
    if (id?.getQualifiedName === undefined || id.getQualifiedName() !== "STRING") { id = undefined; }
    if (id === undefined) { id = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.id); }
    return state;
  }
  async tx_phase(INPUT) {
    return zrap_eml.tx_phase(INPUT);
  }
  static async tx_phase(INPUT) {
    let phase = INPUT?.phase;
    if (phase?.getQualifiedName === undefined || phase.getQualifiedName() !== "STRING") { phase = undefined; }
    if (phase === undefined) { phase = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.phase); }
  }
  async mail_send(INPUT) {
    return zrap_eml.mail_send(INPUT);
  }
  static async mail_send(INPUT) {
    let id = new abap.types.String({qualifiedName: "STRING"});
    let sender = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.sender) {sender.set(INPUT.sender);}
    let reply_to = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.reply_to) {reply_to.set(INPUT.reply_to);}
    let subject = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.subject) {subject.set(INPUT.subject);}
    let recipients = INPUT?.recipients;
    let parts = INPUT?.parts;
    return id;
  }
  async query_data(INPUT) {
    return zrap_eml.query_data(INPUT);
  }
  static async query_data(INPUT) {
    let data = INPUT?.data;
  }
  async query_total(INPUT) {
    return zrap_eml.query_total(INPUT);
  }
  static async query_total(INPUT) {
    let total = INPUT?.total;
    if (total?.getQualifiedName === undefined || total.getQualifiedName() !== "INT8") { total = undefined; }
    if (total === undefined) { total = new abap.types.Integer8({qualifiedName: "INT8"}).set(INPUT.total); }
  }
}
abap.Classes['ZRAP_EML'] = zrap_eml;
export {zrap_eml};