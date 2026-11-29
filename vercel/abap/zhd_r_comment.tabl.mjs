abap.DDIC["ZHD_R_COMMENT"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8}),
"commentno": new abap.types.Numc({length: 4}),
"commenttext": new abap.types.Character(1000, {}),
"createdby": new abap.types.Character(12, {}),
"createdat": new abap.types.Packed({length: 11, decimals: 7}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7})}, "ZHD_R_COMMENT", "ZHD_R_COMMENT", {}, {})); })(),
  "keyFields": ["TICKETID","COMMENTNO"],
  "description": "CDS entity ZHD_R_Comment",
};