const {cx_root} = await import("./cx_root.clas.mjs");
class cl_abap_behv {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_ABAP_BEHV';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"NEW_MESSAGE": {"visibility": "O", "parameters": {"OBJ": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "ID": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "NUMBER": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "SEVERITY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "V1": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "SimpleType"}, "V2": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "SimpleType"}, "V3": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "SimpleType"}, "V4": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "SimpleType"}}},
  "NEW_MESSAGE_WITH_TEXT": {"visibility": "O", "parameters": {"OBJ": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "SEVERITY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "TEXT": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "CSequenceType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
      "new_message": this.new_message.bind(this),
      "new_message_with_text": this.new_message_with_text.bind(this),
    };
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async new_message(INPUT) {
    let obj = new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"});
    let id = INPUT?.id;
    let number = INPUT?.number;
    let severity = INPUT?.severity;
    if (severity?.getQualifiedName === undefined || severity.getQualifiedName() !== "IF_ABAP_BEHV_MESSAGE=>T_SEVERITY") { severity = undefined; }
    if (severity === undefined) { severity = new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}).set(INPUT.severity); }
    let v1 = INPUT?.v1 || new abap.types.Character();
    let v2 = INPUT?.v2 || new abap.types.Character();
    let v3 = INPUT?.v3 || new abap.types.Character();
    let v4 = INPUT?.v4 || new abap.types.Character();
    let t1 = new abap.types.String({qualifiedName: "STRING"});
    let t2 = new abap.types.String({qualifiedName: "STRING"});
    let t3 = new abap.types.String({qualifiedName: "STRING"});
    let t4 = new abap.types.String({qualifiedName: "STRING"});
    if ((INPUT && INPUT.v1)) {
      t1.set(new abap.types.String().set(`${abap.templateFormatting(v1)}`));
    }
    if ((INPUT && INPUT.v2)) {
      t2.set(new abap.types.String().set(`${abap.templateFormatting(v2)}`));
    }
    if ((INPUT && INPUT.v3)) {
      t3.set(new abap.types.String().set(`${abap.templateFormatting(v3)}`));
    }
    if ((INPUT && INPUT.v4)) {
      t4.set(new abap.types.String().set(`${abap.templateFormatting(v4)}`));
    }
    obj.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_MESSAGE", RTTIName: "\\CLASS=ZRAP_CL_MESSAGE"}).set(await (new abap.Classes['ZRAP_CL_MESSAGE']()).constructor_({severity: severity, msgid: new abap.types.String().set(`${abap.templateFormatting(id)}`), msgno: new abap.types.String().set(`${abap.templateFormatting(number)}`), msgv1: t1, msgv2: t2, msgv3: t3, msgv4: t4}))));
    return obj;
  }
  async new_message_with_text(INPUT) {
    let obj = new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"});
    let severity = new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});
    if (INPUT && INPUT.severity) {severity.set(INPUT.severity);}
    if (INPUT === undefined || INPUT.severity === undefined) {severity = abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().error;}
    let text = INPUT?.text || new abap.types.Character();
    obj.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_MESSAGE", RTTIName: "\\CLASS=ZRAP_CL_MESSAGE"}).set(await (new abap.Classes['ZRAP_CL_MESSAGE']()).constructor_({severity: severity, text: new abap.types.String().set(`${abap.templateFormatting(text)}`)}))));
    return obj;
  }
}
abap.Classes['CL_ABAP_BEHV'] = cl_abap_behv;
export {cl_abap_behv};