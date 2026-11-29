const {cx_number_ranges} = await import("./cx_number_ranges.clas.mjs");
const {cx_root} = await import("./cx_root.clas.mjs");
class cx_nr_object_not_found extends cx_number_ranges {
  static STATIC_SUPER = cx_number_ranges;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CX_NR_OBJECT_NOT_FOUND';
  static IMPLEMENTED_INTERFACES = ["IF_MESSAGE","IF_MESSAGE","IF_MESSAGE","IF_MESSAGE"];
  static ATTRIBUTES = {};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"TEXTID": {"type": () => {return new abap.types.Character(32, {"qualifiedName":"SOTR_CONC","ddicName":"SOTR_CONC"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "PREVIOUS": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "CX_ROOT", RTTIName: "\\CLASS=CX_ROOT"});}, "is_optional": "X", "parm_kind": "I", "type_name": "ObjectReferenceType"}, "ZRAP_TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}}};
  constructor() {
    const sup = super();
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = Object.create(sup.FRIENDS_ACCESS_INSTANCE || null);
    this.FRIENDS_ACCESS_INSTANCE["SUPER"] = sup.FRIENDS_ACCESS_INSTANCE;
  }
  async constructor_(INPUT) {
    let textid = new abap.types.Character(32, {"qualifiedName":"SOTR_CONC","ddicName":"SOTR_CONC"});
    if (INPUT && INPUT.textid) {textid.set(INPUT.textid);}
    let previous = new abap.types.ABAPObject({qualifiedName: "CX_ROOT", RTTIName: "\\CLASS=CX_ROOT"});
    if (INPUT && INPUT.previous) {previous.set(INPUT.previous);}
    let zrap_text = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.zrap_text) {zrap_text.set(INPUT.zrap_text);}
    await super.constructor_({textid: textid, previous: previous, zrap_text: zrap_text});
    return this;
  }
}
abap.Classes['CX_NR_OBJECT_NOT_FOUND'] = cx_nr_object_not_found;
export {cx_nr_object_not_found};