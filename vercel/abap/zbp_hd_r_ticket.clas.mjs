await import("./zbp_hd_r_ticket.clas.locals.mjs");
const {cx_root} = await import("./cx_root.clas.mjs");
const {cl_abap_behavior_handler} = await import("./cl_abap_behavior_handler.clas.mjs");
const {cl_abap_behavior_saver} = await import("./cl_abap_behavior_saver.clas.mjs");
class zbp_hd_r_ticket {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZBP_HD_R_TICKET';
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
abap.Classes['ZBP_HD_R_TICKET'] = zbp_hd_r_ticket;
export {zbp_hd_r_ticket};