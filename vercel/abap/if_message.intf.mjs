class if_message {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_MESSAGE';
  static ATTRIBUTES = {};
  static METHODS = {"GET_TEXT": {"visibility": "U", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}}},
  "GET_LONGTEXT": {"visibility": "U", "parameters": {"RESULT": {"type": () => {return new abap.types.String({qualifiedName: "STRING"});}, "is_optional": " ", "parm_kind": "R", "type_name": "StringType"}, "PRESERVE_NEWLINES": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}}}};
}
abap.Classes['IF_MESSAGE'] = if_message;
export {if_message};