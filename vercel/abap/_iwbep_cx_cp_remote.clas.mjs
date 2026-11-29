const {$iwbep$cx_gateway} = await import("./_iwbep_cx_gateway.clas.mjs");
const {cx_root} = await import("./cx_root.clas.mjs");
class $iwbep$cx_cp_remote extends $iwbep$cx_gateway {
  static STATIC_SUPER = $iwbep$cx_gateway;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = '/IWBEP/CX_CP_REMOTE';
  static IMPLEMENTED_INTERFACES = ["IF_MESSAGE","IF_MESSAGE","IF_MESSAGE","IF_MESSAGE"];
  static ATTRIBUTES = {"HTTP_STATUS_CODE": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "HTTP_ERROR_BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"TEXTID": {"type": () => {return new abap.types.Character(32, {"qualifiedName":"SOTR_CONC","ddicName":"SOTR_CONC"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "PREVIOUS": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "CX_ROOT", RTTIName: "\\CLASS=CX_ROOT"});}, "is_optional": "X", "parm_kind": "I", "type_name": "ObjectReferenceType"}, "ZRAP_TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "HTTP_STATUS_CODE": {"type": () => {return new abap.types.Integer({qualifiedName: "I"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "HTTP_ERROR_BODY": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}}};
  constructor() {
    const sup = super();
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = Object.create(sup.FRIENDS_ACCESS_INSTANCE || null);
    this.FRIENDS_ACCESS_INSTANCE["SUPER"] = sup.FRIENDS_ACCESS_INSTANCE;
    this.http_status_code = new abap.types.Integer({qualifiedName: "I"});
    this.http_error_body = new abap.types.String({qualifiedName: "STRING"});
  }
  async constructor_(INPUT) {
    let textid = new abap.types.Character(32, {"qualifiedName":"SOTR_CONC","ddicName":"SOTR_CONC"});
    if (INPUT && INPUT.textid) {textid.set(INPUT.textid);}
    let previous = new abap.types.ABAPObject({qualifiedName: "CX_ROOT", RTTIName: "\\CLASS=CX_ROOT"});
    if (INPUT && INPUT.previous) {previous.set(INPUT.previous);}
    let zrap_text = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.zrap_text) {zrap_text.set(INPUT.zrap_text);}
    let http_status_code = new abap.types.Integer({qualifiedName: "I"});
    if (INPUT && INPUT.http_status_code) {http_status_code.set(INPUT.http_status_code);}
    let http_error_body = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.http_error_body) {http_error_body.set(INPUT.http_error_body);}
    await super.constructor_({textid: textid, previous: previous, zrap_text: zrap_text});
    this.me.get().http_status_code.set(http_status_code);
    this.me.get().http_error_body.set(http_error_body);
    return this;
  }
}
abap.Classes['/IWBEP/CX_CP_REMOTE'] = $iwbep$cx_cp_remote;
export {$iwbep$cx_cp_remote};