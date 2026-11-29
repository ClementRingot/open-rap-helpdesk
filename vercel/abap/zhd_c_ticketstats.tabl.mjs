abap.DDIC["ZHD_C_TICKETSTATS"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"status": new abap.types.Character(1, {}),
"priority": new abap.types.Character(1, {}),
"statusname": new abap.types.Character(20, {}),
"priorityname": new abap.types.Character(20, {}),
"ticketcount": new abap.types.Integer({qualifiedName: "I"})}, "ZHD_C_TICKETSTATS", "ZHD_C_TICKETSTATS", {}, {})); })(),
  "keyFields": ["STATUS","PRIORITY"],
  "description": "CDS entity ZHD_C_TicketStats",
};