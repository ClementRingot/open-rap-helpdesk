const {cx_root} = await import("./cx_root.clas.mjs");
class zrap_cl_http_destination {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_HTTP_DESTINATION';
  static IMPLEMENTED_INTERFACES = ["IF_HTTP_DESTINATION"];
  static ATTRIBUTES = {"URL": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"URL": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "I", "type_name": "StringType"}, "NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.url = new abap.types.String({qualifiedName: "STRING"});
    this.name = new abap.types.String({qualifiedName: "STRING"});
  }
  async constructor_(INPUT) {
    let url = INPUT?.url;
    if (url?.getQualifiedName === undefined || url.getQualifiedName() !== "STRING") { url = undefined; }
    if (url === undefined) { url = new abap.types.String({qualifiedName: "STRING"}).set(INPUT.url); }
    let name = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.name) {name.set(INPUT.name);}
    this.me.get().url.set(url);
    this.me.get().name.set(name);
    return this;
  }
}
abap.Classes['ZRAP_CL_HTTP_DESTINATION'] = zrap_cl_http_destination;
export {zrap_cl_http_destination};