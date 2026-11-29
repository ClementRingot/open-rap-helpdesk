const {cx_root} = await import("./cx_root.clas.mjs");
class cl_abap_context_info {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_ABAP_CONTEXT_INFO';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"GET_SYSTEM_DATE": {"visibility": "U", "is_class": "X", "parameters": {"RV_DATE": {"type": () => {return new abap.types.Date({qualifiedName: "D"});}, "is_optional": " ", "parm_kind": "R", "type_name": "DateType"}}},
  "GET_SYSTEM_TIME": {"visibility": "U", "is_class": "X", "parameters": {"RV_TIME": {"type": () => {return new abap.types.Time({qualifiedName: "T"});}, "is_optional": " ", "parm_kind": "R", "type_name": "TimeType"}}},
  "GET_USER_TECHNICAL_NAME": {"visibility": "U", "is_class": "X", "parameters": {"RV_NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}},
  "GET_USER_ALIAS": {"visibility": "U", "is_class": "X", "parameters": {"RV_ALIAS": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}},
  "GET_USER_FORMATTED_NAME": {"visibility": "U", "is_class": "X", "parameters": {"RV_NAME": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}},
  "GET_USER_LANGUAGE_ABAP_FORMAT": {"visibility": "U", "is_class": "X", "parameters": {"RV_LANGUAGE": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}}};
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
  async get_system_date(INPUT) {
    return cl_abap_context_info.get_system_date(INPUT);
  }
  static async get_system_date(INPUT) {
    let rv_date = new abap.types.Date({qualifiedName: "D"});
    rv_date.set(abap.builtin.sy.get().datum);
    return rv_date;
  }
  async get_system_time(INPUT) {
    return cl_abap_context_info.get_system_time(INPUT);
  }
  static async get_system_time(INPUT) {
    let rv_time = new abap.types.Time({qualifiedName: "T"});
    rv_time.set(abap.builtin.sy.get().uzeit);
    return rv_time;
  }
  async get_user_technical_name(INPUT) {
    return cl_abap_context_info.get_user_technical_name(INPUT);
  }
  static async get_user_technical_name(INPUT) {
    let rv_name = new abap.types.String({qualifiedName: "STRING"});
    rv_name.set(abap.builtin.sy.get().uname);
    return rv_name;
  }
  async get_user_alias(INPUT) {
    return cl_abap_context_info.get_user_alias(INPUT);
  }
  static async get_user_alias(INPUT) {
    let rv_alias = new abap.types.String({qualifiedName: "STRING"});
    rv_alias.set(abap.builtin.sy.get().uname);
    return rv_alias;
  }
  async get_user_formatted_name(INPUT) {
    return cl_abap_context_info.get_user_formatted_name(INPUT);
  }
  static async get_user_formatted_name(INPUT) {
    let rv_name = new abap.types.String({qualifiedName: "STRING"});
    rv_name.set(abap.builtin.sy.get().uname);
    return rv_name;
  }
  async get_user_language_abap_format(INPUT) {
    return cl_abap_context_info.get_user_language_abap_format(INPUT);
  }
  static async get_user_language_abap_format(INPUT) {
    let rv_language = new abap.types.String({qualifiedName: "STRING"});
    rv_language.set(abap.builtin.sy.get().langu);
    return rv_language;
  }
}
abap.Classes['CL_ABAP_CONTEXT_INFO'] = cl_abap_context_info;
export {cl_abap_context_info};