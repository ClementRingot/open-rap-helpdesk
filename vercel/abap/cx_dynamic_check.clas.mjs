const {cx_root} = await import("./cx_root.clas.mjs");
class cx_dynamic_check extends cx_root {
  static STATIC_SUPER = cx_root;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CX_DYNAMIC_CHECK';
  static IMPLEMENTED_INTERFACES = ["IF_MESSAGE"];
  static ATTRIBUTES = {};
  static METHODS = {};
  constructor() {
    const sup = super();
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = Object.create(sup.FRIENDS_ACCESS_INSTANCE || null);
    this.FRIENDS_ACCESS_INSTANCE["SUPER"] = sup.FRIENDS_ACCESS_INSTANCE;
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
}
abap.Classes['CX_DYNAMIC_CHECK'] = cx_dynamic_check;
export {cx_dynamic_check};