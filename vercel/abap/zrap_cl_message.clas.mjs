const {cx_root} = await import("./cx_root.clas.mjs");
function $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_0() { return new abap.types.Structure({
"error": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"warning": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"information": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"success": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"none": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"})}, undefined, undefined, {}, {}); }
function $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_1() { return new abap.types.Structure({
"msgid": new abap.types.Character(20, {}),
"msgno": new abap.types.Numc({length: 3}),
"attr1": new abap.types.Character(30, {}),
"attr2": new abap.types.Character(30, {}),
"attr3": new abap.types.Character(30, {}),
"attr4": new abap.types.Character(30, {})}, "SCX_T100KEY", "SCX_T100KEY", {}, {}); }
function $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_2() { return new abap.types.Structure({
"msgid": new abap.types.Character(20, {"qualifiedName":"SYMSGID","ddicName":"SYMSGID"}),
"msgno": new abap.types.Numc({length: 3, qualifiedName: "SYMSGNO"}),
"attr1": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr2": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr3": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr4": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"})}, undefined, undefined, {}, {}); }
class zrap_cl_message {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'ZRAP_CL_MESSAGE';
  static IMPLEMENTED_INTERFACES = ["IF_ABAP_BEHV_MESSAGE","IF_T100_DYN_MSG","IF_T100_MESSAGE","IF_MESSAGE"];
  static ATTRIBUTES = {"TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGNO": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGV1": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGV2": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGV3": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "MSGV4": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_ABAP_BEHV_MESSAGE~M_SEVERITY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_ABAP_BEHV_MESSAGE~SEVERITY": {"type": () => {return $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_0();}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_T100_DYN_MSG~MSGTY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"SYMSGTY","ddicName":"SYMSGTY"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV1": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV2": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV3": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV4": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_MESSAGE~T100KEY": {"type": () => {return $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_1();}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_MESSAGE~DEFAULT_TEXTID": {"type": () => {return $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_2();}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"CONSTRUCTOR": {"visibility": "U", "parameters": {"SEVERITY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "TEXT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGID": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGNO": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGV1": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGV2": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGV3": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}, "MSGV4": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": "X", "parm_kind": "I", "type_name": "StringType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
    this.text = new abap.types.String({qualifiedName: "STRING"});
    this.msgid = new abap.types.String({qualifiedName: "STRING"});
    this.msgno = new abap.types.String({qualifiedName: "STRING"});
    this.msgv1 = new abap.types.String({qualifiedName: "STRING"});
    this.msgv2 = new abap.types.String({qualifiedName: "STRING"});
    this.msgv3 = new abap.types.String({qualifiedName: "STRING"});
    this.msgv4 = new abap.types.String({qualifiedName: "STRING"});
    this.if_abap_behv_message$severity = abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity;
    if (this.if_abap_behv_message$m_severity === undefined) this.if_abap_behv_message$m_severity = new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});
    if (this.if_t100_dyn_msg$msgty === undefined) this.if_t100_dyn_msg$msgty = new abap.types.Character(1, {"qualifiedName":"SYMSGTY","ddicName":"SYMSGTY"});
    if (this.if_t100_dyn_msg$msgv1 === undefined) this.if_t100_dyn_msg$msgv1 = new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});
    if (this.if_t100_dyn_msg$msgv2 === undefined) this.if_t100_dyn_msg$msgv2 = new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});
    if (this.if_t100_dyn_msg$msgv3 === undefined) this.if_t100_dyn_msg$msgv3 = new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});
    if (this.if_t100_dyn_msg$msgv4 === undefined) this.if_t100_dyn_msg$msgv4 = new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});
    this.if_t100_message$default_textid = abap.Classes['IF_T100_MESSAGE'].if_t100_message$default_textid;
    if (this.if_t100_message$t100key === undefined) this.if_t100_message$t100key = $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_1();
  }
  async constructor_(INPUT) {
    let severity = INPUT?.severity;
    if (severity?.getQualifiedName === undefined || severity.getQualifiedName() !== "IF_ABAP_BEHV_MESSAGE=>T_SEVERITY") { severity = undefined; }
    if (severity === undefined) { severity = new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}).set(INPUT.severity); }
    let text = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.text) {text.set(INPUT.text);}
    let msgid = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgid) {msgid.set(INPUT.msgid);}
    let msgno = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgno) {msgno.set(INPUT.msgno);}
    let msgv1 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgv1) {msgv1.set(INPUT.msgv1);}
    let msgv2 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgv2) {msgv2.set(INPUT.msgv2);}
    let msgv3 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgv3) {msgv3.set(INPUT.msgv3);}
    let msgv4 = new abap.types.String({qualifiedName: "STRING"});
    if (INPUT && INPUT.msgv4) {msgv4.set(INPUT.msgv4);}
    this.if_abap_behv_message$m_severity.set(severity);
    this.me.get().text.set(text);
    this.me.get().msgid.set(msgid);
    this.me.get().msgno.set(msgno);
    this.me.get().msgv1.set(msgv1);
    this.me.get().msgv2.set(msgv2);
    this.me.get().msgv3.set(msgv3);
    this.me.get().msgv4.set(msgv4);
    this.if_t100_message$t100key.get().msgid.set(msgid);
    this.if_t100_message$t100key.get().msgno.set(msgno);
    this.if_t100_dyn_msg$msgty.set(severity);
    this.if_t100_dyn_msg$msgv1.set(msgv1);
    this.if_t100_dyn_msg$msgv2.set(msgv2);
    this.if_t100_dyn_msg$msgv3.set(msgv3);
    this.if_t100_dyn_msg$msgv4.set(msgv4);
    return this;
  }
  async if_message$get_text(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    if (abap.compare.initial(this.text) === false || abap.compare.initial(this.msgid)) {
      result.set(this.text);
      return result;
    }
    result.set((await abap.Classes['ZRAP_EML'].message_text({id: this.msgid, number: this.msgno, v1: this.msgv1, v2: this.msgv2, v3: this.msgv3, v4: this.msgv4, text: 1})));
    return result;
  }
  async if_message$get_longtext(INPUT) {
    let result = new abap.types.String({qualifiedName: "STRING"});
    let preserve_newlines = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.preserve_newlines) {preserve_newlines.set(INPUT.preserve_newlines);}
    result.set((await this.if_message$get_text({result: 1})));
    return result;
  }
}
abap.Classes['ZRAP_CL_MESSAGE'] = zrap_cl_message;
zrap_cl_message.if_abap_behv_message$severity = $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_0();
zrap_cl_message.if_abap_behv_message$severity.get().error.set('E');
zrap_cl_message.if_abap_behv_message$severity.get().warning.set('W');
zrap_cl_message.if_abap_behv_message$severity.get().information.set('I');
zrap_cl_message.if_abap_behv_message$severity.get().success.set('S');
zrap_cl_message.if_abap_behv_message$severity.get().none.set('');
zrap_cl_message.if_t100_message$default_textid = $t_enJhcF9jbF9tZXNzYWdlLmNsYXMubWpz_2();
zrap_cl_message.if_t100_message$default_textid.get().msgid.set('SY');
zrap_cl_message.if_t100_message$default_textid.get().msgno.set('530');
zrap_cl_message.if_t100_message$default_textid.get().attr1.set('');
zrap_cl_message.if_t100_message$default_textid.get().attr2.set('');
zrap_cl_message.if_t100_message$default_textid.get().attr3.set('');
zrap_cl_message.if_t100_message$default_textid.get().attr4.set('');
export {zrap_cl_message};