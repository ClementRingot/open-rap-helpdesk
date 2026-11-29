const {cx_root} = await import("./cx_root.clas.mjs");
class $iwbep$cl_v4_abs_pm_model_prov {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = '/IWBEP/CL_V4_ABS_PM_MODEL_PROV';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {};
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
}
abap.Classes['/IWBEP/CL_V4_ABS_PM_MODEL_PROV'] = $iwbep$cl_v4_abs_pm_model_prov;
export {$iwbep$cl_v4_abs_pm_model_prov};