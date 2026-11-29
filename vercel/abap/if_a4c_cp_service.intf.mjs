class if_a4c_cp_service {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_A4C_CP_SERVICE';
  static ATTRIBUTES = {"SERVICE_SPECIFIC": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_a4c_cp_service=>ty_authn_mode"});}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "USER_PROPAGATION": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"if_a4c_cp_service=>ty_authn_mode"});}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {};
}
abap.Classes['IF_A4C_CP_SERVICE'] = if_a4c_cp_service;
if_a4c_cp_service.if_a4c_cp_service$service_specific = new abap.types.Character(1, {"qualifiedName":"if_a4c_cp_service=>ty_authn_mode"});
if_a4c_cp_service.if_a4c_cp_service$service_specific.set('S');
if_a4c_cp_service.if_a4c_cp_service$user_propagation = new abap.types.Character(1, {"qualifiedName":"if_a4c_cp_service=>ty_authn_mode"});
if_a4c_cp_service.if_a4c_cp_service$user_propagation.set('U');
if_a4c_cp_service.ty_authn_mode = new abap.types.Character(1, {"qualifiedName":"if_a4c_cp_service=>ty_authn_mode"});
export {if_a4c_cp_service};