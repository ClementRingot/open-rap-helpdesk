const {cx_root} = await import("./cx_root.clas.mjs");
class cl_web_http_client_manager {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_WEB_HTTP_CLIENT_MANAGER';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_BY_HTTP_DESTINATION": {"visibility": "U", "is_class": "X", "exceptions": ["CX_WEB_HTTP_CLIENT_ERROR"], "parameters": {"R_CLIENT": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "I_DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});}, "is_optional": " ", "parm_kind": "I", "type_name": "ObjectReferenceType"}}}};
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
  async create_by_http_destination(INPUT) {
    return cl_web_http_client_manager.create_by_http_destination(INPUT);
  }
  static async create_by_http_destination(INPUT) {
    let r_client = new abap.types.ABAPObject({qualifiedName: "IF_WEB_HTTP_CLIENT", RTTIName: "\\INTERFACE=IF_WEB_HTTP_CLIENT"});
    let i_destination = INPUT?.i_destination;
    if (i_destination?.getQualifiedName === undefined || i_destination.getQualifiedName() !== "IF_HTTP_DESTINATION") { i_destination = undefined; }
    if (i_destination === undefined) { i_destination = new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"}).set(INPUT.i_destination); }
    let destination = new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"});
    if (abap.compare.initial(i_destination)) {
      const unique1 = await (new abap.Classes['CX_WEB_HTTP_CLIENT_ERROR']()).constructor_({zrap_text: new abap.types.String().set(`create_by_http_destination: no destination`)});
      unique1.EXTRA_CX = {"INTERNAL_FILENAME": "cl_web_http_client_manager.clas.abap","INTERNAL_LINE": 13};
      throw unique1;
    }
    await abap.statements.cast(destination, i_destination, {"INTERNAL_FILENAME": "cl_web_http_client_manager.clas.abap","INTERNAL_LINE": 15});
    r_client.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_CLIENT", RTTIName: "\\CLASS=ZRAP_CL_HTTP_CLIENT"}).set(await (new abap.Classes['ZRAP_CL_HTTP_CLIENT']()).constructor_({destination: destination}))));
    return r_client;
  }
}
abap.Classes['CL_WEB_HTTP_CLIENT_MANAGER'] = cl_web_http_client_manager;
export {cl_web_http_client_manager};