function $t_aWZfYWJhcF9iZWh2X21lc3NhZ2UuaW50Zi5tanM_0() { return new abap.types.Structure({
"error": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"warning": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"information": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"success": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"}),
"none": new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"})}, undefined, undefined, {}, {}); }
class if_abap_behv_message {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_ABAP_BEHV_MESSAGE';
  static ATTRIBUTES = {"M_SEVERITY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "SEVERITY": {"type": () => {return $t_aWZfYWJhcF9iZWh2X21lc3NhZ2UuaW50Zi5tanM_0();}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "IF_T100_DYN_MSG~MSGTY": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"SYMSGTY","ddicName":"SYMSGTY"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV1": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV2": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV3": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_DYN_MSG~MSGV4": {"type": () => {return new abap.types.Character(50, {"qualifiedName":"SYMSGV","ddicName":"SYMSGV"});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_MESSAGE~T100KEY": {"type": () => {return new abap.types.Structure({
  "msgid": new abap.types.Character(20, {}),
  "msgno": new abap.types.Numc({length: 3}),
  "attr1": new abap.types.Character(30, {}),
  "attr2": new abap.types.Character(30, {}),
  "attr3": new abap.types.Character(30, {}),
  "attr4": new abap.types.Character(30, {})}, "SCX_T100KEY", "SCX_T100KEY", {}, {});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "IF_T100_MESSAGE~DEFAULT_TEXTID": {"type": () => {return new abap.types.Structure({
  "msgid": new abap.types.Character(20, {"qualifiedName":"SYMSGID","ddicName":"SYMSGID"}),
  "msgno": new abap.types.Numc({length: 3, qualifiedName: "SYMSGNO"}),
  "attr1": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
  "attr2": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
  "attr3": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
  "attr4": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"})}, undefined, undefined, {}, {});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {};
  static IMPLEMENTED_INTERFACES = ["IF_T100_DYN_MSG"];
}
abap.Classes['IF_ABAP_BEHV_MESSAGE'] = if_abap_behv_message;
if_abap_behv_message.if_abap_behv_message$severity = $t_aWZfYWJhcF9iZWh2X21lc3NhZ2UuaW50Zi5tanM_0();
if_abap_behv_message.if_abap_behv_message$severity.get().error.set('E');
if_abap_behv_message.if_abap_behv_message$severity.get().warning.set('W');
if_abap_behv_message.if_abap_behv_message$severity.get().information.set('I');
if_abap_behv_message.if_abap_behv_message$severity.get().success.set('S');
if_abap_behv_message.if_abap_behv_message$severity.get().none.set('');
if_abap_behv_message.t_severity = new abap.types.Character(1, {"qualifiedName":"if_abap_behv_message=>t_severity"});
export {if_abap_behv_message};