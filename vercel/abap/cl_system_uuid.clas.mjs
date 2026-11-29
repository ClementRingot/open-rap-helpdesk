const {cx_root} = await import("./cx_root.clas.mjs");
class cl_system_uuid {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_SYSTEM_UUID';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_UUID_X16_STATIC": {"visibility": "U", "is_class": "X", "exceptions": ["CX_UUID_ERROR"], "parameters": {"UUID": {"type": () => {return new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});}, "is_optional": " ", "parm_kind": "R", "type_name": "HexType"}}},
  "CREATE_UUID_C32_STATIC": {"visibility": "U", "is_class": "X", "exceptions": ["CX_UUID_ERROR"], "parameters": {"UUID": {"type": () => {return new abap.types.Character(32, {"qualifiedName":"SYSUUID_C32","ddicName":"SYSUUID_C32"});}, "is_optional": " ", "parm_kind": "R", "type_name": "CharacterType"}}},
  "CREATE_UUID_C36_STATIC": {"visibility": "U", "is_class": "X", "exceptions": ["CX_UUID_ERROR"], "parameters": {"UUID": {"type": () => {return new abap.types.Character(36, {"qualifiedName":"SYSUUID_C36","ddicName":"SYSUUID_C36"});}, "is_optional": " ", "parm_kind": "R", "type_name": "CharacterType"}}}};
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
  async create_uuid_x16_static(INPUT) {
    return cl_system_uuid.create_uuid_x16_static(INPUT);
  }
  static async create_uuid_x16_static(INPUT) {
    let uuid = new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});
    uuid.set((await abap.Classes['ZRAP_EML'].uuid({uuid: 1})));
    return uuid;
  }
  async create_uuid_c32_static(INPUT) {
    return cl_system_uuid.create_uuid_c32_static(INPUT);
  }
  static async create_uuid_c32_static(INPUT) {
    let uuid = new abap.types.Character(32, {"qualifiedName":"SYSUUID_C32","ddicName":"SYSUUID_C32"});
    let raw = new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});
    raw.set((await abap.Classes['ZRAP_EML'].uuid({uuid: 1})));
    uuid.set(raw);
    return uuid;
  }
  async create_uuid_c36_static(INPUT) {
    return cl_system_uuid.create_uuid_c36_static(INPUT);
  }
  static async create_uuid_c36_static(INPUT) {
    let uuid = new abap.types.Character(36, {"qualifiedName":"SYSUUID_C36","ddicName":"SYSUUID_C36"});
    let raw = new abap.types.Hex({length: 16, qualifiedName: "SYSUUID_X16"});
    let hex = new abap.types.Character(32, {});
    raw.set((await abap.Classes['ZRAP_EML'].uuid({uuid: 1})));
    hex.set(raw);
    uuid.set(new abap.types.String().set(`${abap.templateFormatting(hex.getOffset({length: 8}))}-${abap.templateFormatting(hex.getOffset({offset: 8, length: 4}))}-${abap.templateFormatting(hex.getOffset({offset: 12, length: 4}))}-${abap.templateFormatting(hex.getOffset({offset: 16, length: 4}))}-${abap.templateFormatting(hex.getOffset({offset: 20, length: 12}))}`));
    abap.statements.translate(uuid, "LOWER");
    return uuid;
  }
}
abap.Classes['CL_SYSTEM_UUID'] = cl_system_uuid;
export {cl_system_uuid};