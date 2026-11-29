const {cl_abap_behavior_saver} = await import("./cl_abap_behavior_saver.clas.mjs");
const {cx_root} = await import("./cx_root.clas.mjs");
class cl_abap_behavior_saver_failed extends cl_abap_behavior_saver {
  static STATIC_SUPER = cl_abap_behavior_saver;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_ABAP_BEHAVIOR_SAVER_FAILED';
  static IMPLEMENTED_INTERFACES = [];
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
abap.Classes['CL_ABAP_BEHAVIOR_SAVER_FAILED'] = cl_abap_behavior_saver_failed;
export {cl_abap_behavior_saver_failed};