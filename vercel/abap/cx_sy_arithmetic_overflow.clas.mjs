const {cx_sy_arithmetic_error} = await import("./cx_sy_arithmetic_error.clas.mjs");
const {cx_root} = await import("./cx_root.clas.mjs");
class cx_sy_arithmetic_overflow extends cx_sy_arithmetic_error {
  static STATIC_SUPER = cx_sy_arithmetic_error;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CX_SY_ARITHMETIC_OVERFLOW';
  static IMPLEMENTED_INTERFACES = ["IF_MESSAGE","IF_MESSAGE","IF_MESSAGE","IF_MESSAGE"];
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
abap.Classes['CX_SY_ARITHMETIC_OVERFLOW'] = cx_sy_arithmetic_overflow;
export {cx_sy_arithmetic_overflow};