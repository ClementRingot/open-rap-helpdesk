function $t_enJhcF9pZl9odHRwLmludGYubWpz_0() { return new abap.types.Structure({
"name": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-NAME"}),
"value": new abap.types.String({qualifiedName: "ZRAP_IF_HTTP=>TY_HEADER-VALUE"})}, "zrap_if_http=>ty_header", undefined, {}, {}); }
class zrap_if_http {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'ZRAP_IF_HTTP';
  static ATTRIBUTES = {};
  static METHODS = {};
}
abap.Classes['ZRAP_IF_HTTP'] = zrap_if_http;zrap_if_http.ty_header = $t_enJhcF9pZl9odHRwLmludGYubWpz_0();
zrap_if_http.tt_header = abap.types.TableFactory.construct($t_enJhcF9pZl9odHRwLmludGYubWpz_0(), {"withHeader":false,"keyType":"EMPTY","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_if_http=>tt_header");
export {zrap_if_http};