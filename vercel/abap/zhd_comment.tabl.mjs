abap.DDIC["ZHD_COMMENT"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"ticket_id": new abap.types.Numc({length: 8}),
"comment_no": new abap.types.Numc({length: 4}),
"comment_text": new abap.types.Character(1000, {}),
"created_by": new abap.types.Character(12, {}),
"created_at": new abap.types.Packed({length: 11, decimals: 7}),
"local_last_changed_at": new abap.types.Packed({length: 11, decimals: 7})}, "ZHD_COMMENT", "ZHD_COMMENT", {}, {})); })(),
  "keyFields": ["TICKET_ID","COMMENT_NO"],
  "description": "Comments of the helpdesk tickets",
};