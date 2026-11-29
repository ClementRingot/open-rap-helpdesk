abap.DDIC["ZHD_PRIORITY"] = {
  "objectType": "TABL",
  "type": (() => { let _t; return () => (_t ??= new abap.types.Structure({
"priority": new abap.types.Character(1, {}),
"priority_name": new abap.types.Character(20, {}),
"criticality": new abap.types.Integer({qualifiedName: "I"})}, "ZHD_PRIORITY", "ZHD_PRIORITY", {}, {})); })(),
  "keyFields": ["PRIORITY"],
  "description": "Ticket priorities",
};