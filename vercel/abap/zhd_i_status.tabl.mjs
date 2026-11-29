abap.DDIC["ZHD_I_STATUS"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"status": new abap.types.Character(1, {}),
"statusname": new abap.types.Character(20, {}),
"criticality": new abap.types.Integer({qualifiedName: "I"})}, "ZHD_I_STATUS", "ZHD_I_STATUS", {}, {})); })(),
  "keyFields": ["STATUS"],
  "description": "CDS entity ZHD_I_Status",
};