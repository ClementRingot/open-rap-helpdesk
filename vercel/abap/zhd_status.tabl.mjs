abap.DDIC["ZHD_STATUS"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"status": new abap.types.Character(1, {}),
"status_name": new abap.types.Character(20, {}),
"criticality": new abap.types.Integer({qualifiedName: "I"})}, "ZHD_STATUS", "ZHD_STATUS", {}, {})); })(),
  "keyFields": ["STATUS"],
  "description": "Ticket statuses",
};