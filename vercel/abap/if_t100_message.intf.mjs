function $t_aWZfdDEwMF9tZXNzYWdlLmludGYubWpz_1() { return new abap.types.Structure({
"msgid": new abap.types.Character(20, {"qualifiedName":"SYMSGID","ddicName":"SYMSGID"}),
"msgno": new abap.types.Numc({length: 3, qualifiedName: "SYMSGNO"}),
"attr1": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr2": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr3": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"}),
"attr4": new abap.types.Character(30, {"qualifiedName":"SCX_ATTRNAME","ddicName":"SCX_ATTRNAME"})}, undefined, undefined, {}, {}); }
class if_t100_message {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_T100_MESSAGE';
  static ATTRIBUTES = {"T100KEY": {"type": () => {return new abap.types.Structure({
  "msgid": new abap.types.Character(20, {}),
  "msgno": new abap.types.Numc({length: 3}),
  "attr1": new abap.types.Character(30, {}),
  "attr2": new abap.types.Character(30, {}),
  "attr3": new abap.types.Character(30, {}),
  "attr4": new abap.types.Character(30, {})}, "SCX_T100KEY", "SCX_T100KEY", {}, {});}, "visibility": "U", "is_constant": " ", "is_class": " "},
  "DEFAULT_TEXTID": {"type": () => {return $t_aWZfdDEwMF9tZXNzYWdlLmludGYubWpz_1();}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {};
  static IMPLEMENTED_INTERFACES = ["IF_MESSAGE"];
}
abap.Classes['IF_T100_MESSAGE'] = if_t100_message;
if_t100_message.if_t100_message$default_textid = $t_aWZfdDEwMF9tZXNzYWdlLmludGYubWpz_1();
if_t100_message.if_t100_message$default_textid.get().msgid.set('SY');
if_t100_message.if_t100_message$default_textid.get().msgno.set('530');
if_t100_message.if_t100_message$default_textid.get().attr1.set('');
if_t100_message.if_t100_message$default_textid.get().attr2.set('');
if_t100_message.if_t100_message$default_textid.get().attr3.set('');
if_t100_message.if_t100_message$default_textid.get().attr4.set('');
export {if_t100_message};