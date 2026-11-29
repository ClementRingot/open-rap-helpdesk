function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_0() { return new abap.types.Structure({
"cause": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"})}, "zrap_dt_zhd_r_ticket=>ts_fail", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"})}, "zrap_dt_zhd_r_ticket=>ts_e1_key", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_pky", undefined, {}, {"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2()}, "zrap_dt_zhd_r_ticket=>ts_e1_tky", undefined, {}, {"%key":true,"%pky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_4() { return new abap.types.Structure({
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"})}, "zrap_dt_zhd_r_ticket=>ts_e1_data", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_5() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"})}, "zrap_dt_zhd_r_ticket=>ts_e1_full", undefined, {}, {"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6() { return new abap.types.Structure({
"ticketid": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"title": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"description": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"category": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"categoryname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"priority": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"priorityname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"prioritycriticality": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"status": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"statusname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"statuscriticality": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"team": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"assignedto": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolution": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"lastchangedby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"lastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"locallastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ctl", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_7() { return new abap.types.Structure({
"ticketid": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"title": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"description": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"category": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"categoryname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"priority": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"priorityname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"prioritycriticality": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"status": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"statusname": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"statuscriticality": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"team": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"assignedto": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolution": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"lastchangedby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"lastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"locallastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_category": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_priority": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_status": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_elem", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8() { return new abap.types.Structure({
"takeover": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolve": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"reopen": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"close": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_act", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_10() { return new abap.types.Structure({
"takeover": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolve": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"reopen": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"close": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ifc_act", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_11() { return new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ifc_asc", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_12() { return new abap.types.Structure({
"dummy": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_fc-dummy"})}, "zrap_dt_zhd_r_ticket=>ts_e1_fc", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_tkyw", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_14() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_5(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6()}, "zrap_dt_zhd_r_ticket=>ts_e1_cre", undefined, {}, {"%key":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_15() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_14(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_cre"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_16() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_4(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6()}, "zrap_dt_zhd_r_ticket=>ts_e1_upd", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_18() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_del", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_19() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_18(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_del"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_20() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_4(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6()}, "zrap_dt_zhd_r_ticket=>ts_e1_chg", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_21() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_20(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_chg"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_22() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6()}, "zrap_dt_zhd_r_ticket=>ts_e1_rimp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"title": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-title"}),
"description": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-description"}),
"category": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-category"}),
"categoryname": new abap.types.Character(40, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-categoryname"}),
"priority": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}),
"priorityname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priorityname"}),
"prioritycriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-PRIORITYCRITICALITY"}),
"status": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-status"}),
"statusname": new abap.types.Character(20, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-statusname"}),
"statuscriticality": new abap.types.Integer({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_DATA-STATUSCRITICALITY"}),
"team": new abap.types.Character(10, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-team"}),
"assignedto": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-assignedto"}),
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-resolution"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-createdat"}),
"lastchangedby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedby"}),
"lastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-lastchangedat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_4()}, "zrap_dt_zhd_r_ticket=>ts_e1_rres", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_25() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_rres"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_26() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_keys", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_28() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_lock", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"})}, "zrap_dt_zhd_r_ticket=>ts_e2_key", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30()}, "zrap_dt_zhd_r_ticket=>ts_e2_pky", undefined, {}, {"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31()}, "zrap_dt_zhd_r_ticket=>ts_e2_tky", undefined, {}, {"%key":true,"%pky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_33() { return new abap.types.Structure({
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"})}, "zrap_dt_zhd_r_ticket=>ts_e2_data", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_34() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"})}, "zrap_dt_zhd_r_ticket=>ts_e2_full", undefined, {}, {"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35() { return new abap.types.Structure({
"ticketid": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commentno": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commenttext": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"locallastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_ctl", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_36() { return new abap.types.Structure({
"ticketid": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commentno": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commenttext": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"locallastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_ticket": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_elem", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_38() { return new abap.types.Structure({
"dummy": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_fc-dummy"})}, "zrap_dt_zhd_r_ticket=>ts_e2_fc", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_39() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32()}, "zrap_dt_zhd_r_ticket=>ts_e2_tkyw", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_40() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_34(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35()}, "zrap_dt_zhd_r_ticket=>ts_e2_cre", undefined, {}, {"%key":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_41() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_40(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_cre"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_42() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_33(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35()}, "zrap_dt_zhd_r_ticket=>ts_e2_upd", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_44() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32()}, "zrap_dt_zhd_r_ticket=>ts_e2_del", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_45() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_44(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_del"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_46() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_33(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35()}, "zrap_dt_zhd_r_ticket=>ts_e2_chg", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_47() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_46(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_chg"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_48() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35()}, "zrap_dt_zhd_r_ticket=>ts_e2_rimp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_50() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"commenttext": new abap.types.Character(1000, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-commenttext"}),
"createdby": new abap.types.Character(12, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_data-createdby"}),
"createdat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-createdat"}),
"locallastchangedat": new abap.types.Packed({length: 11, decimals: 7, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_data-locallastchangedat"}),
"%data": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_33()}, "zrap_dt_zhd_r_ticket=>ts_e2_rres", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_51() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_50(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_rres"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_52() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32()}, "zrap_dt_zhd_r_ticket=>ts_e2_keys", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_54() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32()}, "zrap_dt_zhd_r_ticket=>ts_e2_lock", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_56() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_a1_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_58() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%param": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24()}, "zrap_dt_zhd_r_ticket=>ts_e1_a1_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_60() { return new abap.types.Structure({
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_a2_par-resolution"})}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_par", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_61() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%param": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_60()}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_63() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%param": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24()}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_65() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_a3_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_67() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%param": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24()}, "zrap_dt_zhd_r_ticket=>ts_e1_a3_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_69() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_a4_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_71() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%param": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24()}, "zrap_dt_zhd_r_ticket=>ts_e1_a4_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_73() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%target": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_41()}, "zrap_dt_zhd_r_ticket=>ts_e1_b1_cre", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_75() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35()}, "zrap_dt_zhd_r_ticket=>ts_e1_b1_rimp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_77() { return new abap.types.Structure({
"source": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13(),
"target": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_39()}, "zrap_dt_zhd_r_ticket=>ts_e1_b1_link", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_79() { return new abap.types.Structure({
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8()}, "zrap_dt_zhd_r_ticket=>ts_e1_gauth_req", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_81() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8()}, "zrap_dt_zhd_r_ticket=>ts_e1_iauth_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_83() { return new abap.types.Structure({
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_10(),
"%assoc": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_11(),
"%field": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_12()}, "zrap_dt_zhd_r_ticket=>ts_e1_feat", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_84() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_10(),
"%assoc": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_11(),
"%field": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_12(),
"%features": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_83()}, "zrap_dt_zhd_r_ticket=>ts_e1_ifeat_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%features":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_86() { return new abap.types.Structure({
"dummy": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_gfeat_req-dummy"})}, "zrap_dt_zhd_r_ticket=>ts_e1_gfeat_req", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_87() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%fail": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_0(),
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8(),
"%assoc": new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_asc", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e1_failr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_88() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_87(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_failed"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_89() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3(),
"%msg": new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}),
"%element": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_7(),
"%state_area": new abap.types.String({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_REPR-%STATE_AREA"}),
"%global": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_repr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_90() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_89(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_reported"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_91() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_mapr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_92() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_91(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_mapped"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_93() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%target": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_15()}, "zrap_dt_zhd_r_ticket=>ts_e2_b1_cre", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_95() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%control": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6()}, "zrap_dt_zhd_r_ticket=>ts_e2_b1_rimp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_97() { return new abap.types.Structure({
"source": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_39(),
"target": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13()}, "zrap_dt_zhd_r_ticket=>ts_e2_b1_link", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_99() { return new abap.types.Structure({
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_gauth_req", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_101() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_iauth_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_103() { return new abap.types.Structure({
"%field": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_38()}, "zrap_dt_zhd_r_ticket=>ts_e2_feat", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_104() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%field": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_38(),
"%features": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_103()}, "zrap_dt_zhd_r_ticket=>ts_e2_ifeat_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%features":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_106() { return new abap.types.Structure({
"dummy": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e2_gfeat_req-dummy"})}, "zrap_dt_zhd_r_ticket=>ts_e2_gfeat_req", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_108() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%fail": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_0(),
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%assoc": new abap.types.Structure({
"_ticket": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_asc", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e2_failr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_109() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_108(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_failed"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_110() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32(),
"%msg": new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}),
"%element": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_36(),
"%state_area": new abap.types.String({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E2_REPR-%STATE_AREA"}),
"%global": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%path": new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13()}, "zrap_dt_zhd_r_ticket=>ts_e2_path", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e2_repr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_111() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_110(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_reported"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_112() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31(),
"%tky": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32()}, "zrap_dt_zhd_r_ticket=>ts_e2_mapr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_113() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_112(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_mapped"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_114() { return new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_88(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_109()}, "zrap_dt_zhd_r_ticket=>ts_failed_early", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_115() { return new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_90(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_111(),
"%other": abap.types.TableFactory.construct(new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_other")}, "zrap_dt_zhd_r_ticket=>ts_reported_early", undefined, {}, {}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_117() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%tmp": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_pre", undefined, {"%tmp":"_tmp"}, {"%tmp":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_118() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%tmp": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1(),
"%pre": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_117(),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_mapl", undefined, {"%tmp":"_tmp"}, {"%tmp":true,"%pre":true,"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_119() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_118(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_mapl"); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_120() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno_tmp": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%tmp": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30()}, "zrap_dt_zhd_r_ticket=>ts_e2_pre", undefined, {"%tmp":"_tmp"}, {"%tmp":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_121() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno_tmp": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%tmp": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30(),
"%pre": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_120(),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30()}, "zrap_dt_zhd_r_ticket=>ts_e2_mapl", undefined, {"%tmp":"_tmp"}, {"%tmp":true,"%pre":true,"%key":true}); }
function $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_122() { return abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_121(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_mapl"); }
class zrap_dt_zhd_r_ticket {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'ZRAP_DT_ZHD_R_TICKET';
  static ATTRIBUTES = {};
  static METHODS = {};
}
abap.Classes['ZRAP_DT_ZHD_R_TICKET'] = zrap_dt_zhd_r_ticket;zrap_dt_zhd_r_ticket.flag = new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"});
zrap_dt_zhd_r_ticket.cid = new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"});
zrap_dt_zhd_r_ticket.pid = new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"});
zrap_dt_zhd_r_ticket.ts_fail = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_0();
zrap_dt_zhd_r_ticket.tt_other = abap.types.TableFactory.construct(new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_other");
zrap_dt_zhd_r_ticket.ts_e1_key = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_1();
zrap_dt_zhd_r_ticket.ts_e1_pky = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_2();
zrap_dt_zhd_r_ticket.ts_e1_tky = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_3();
zrap_dt_zhd_r_ticket.ts_e1_data = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_4();
zrap_dt_zhd_r_ticket.ts_e1_full = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_5();
zrap_dt_zhd_r_ticket.ts_e1_ctl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_6();
zrap_dt_zhd_r_ticket.ts_e1_elem = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_7();
zrap_dt_zhd_r_ticket.ts_e1_act = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8();
zrap_dt_zhd_r_ticket.ts_e1_asc = new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_asc", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e1_ifc_act = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_10();
zrap_dt_zhd_r_ticket.ts_e1_ifc_asc = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_11();
zrap_dt_zhd_r_ticket.ts_e1_fc = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_12();
zrap_dt_zhd_r_ticket.ts_e1_tkyw = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13();
zrap_dt_zhd_r_ticket.ts_e1_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_14();
zrap_dt_zhd_r_ticket.tt_e1_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_15();
zrap_dt_zhd_r_ticket.ts_e1_upd = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_16();
zrap_dt_zhd_r_ticket.tt_e1_upd = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_16(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_upd");
zrap_dt_zhd_r_ticket.ts_e1_del = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_18();
zrap_dt_zhd_r_ticket.tt_e1_del = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_19();
zrap_dt_zhd_r_ticket.ts_e1_chg = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_20();
zrap_dt_zhd_r_ticket.tt_e1_chg = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_21();
zrap_dt_zhd_r_ticket.ts_e1_rimp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_22();
zrap_dt_zhd_r_ticket.tt_e1_rimp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_22(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_rimp");
zrap_dt_zhd_r_ticket.ts_e1_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_24();
zrap_dt_zhd_r_ticket.tt_e1_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_25();
zrap_dt_zhd_r_ticket.ts_e1_keys = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_26();
zrap_dt_zhd_r_ticket.tt_e1_keys = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_26(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_keys");
zrap_dt_zhd_r_ticket.ts_e1_lock = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_28();
zrap_dt_zhd_r_ticket.tt_e1_lock = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_28(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_lock");
zrap_dt_zhd_r_ticket.ts_e2_key = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_30();
zrap_dt_zhd_r_ticket.ts_e2_pky = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_31();
zrap_dt_zhd_r_ticket.ts_e2_tky = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_32();
zrap_dt_zhd_r_ticket.ts_e2_data = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_33();
zrap_dt_zhd_r_ticket.ts_e2_full = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_34();
zrap_dt_zhd_r_ticket.ts_e2_ctl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_35();
zrap_dt_zhd_r_ticket.ts_e2_elem = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_36();
zrap_dt_zhd_r_ticket.ts_e2_asc = new abap.types.Structure({
"_ticket": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_asc", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e2_fc = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_38();
zrap_dt_zhd_r_ticket.ts_e2_tkyw = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_39();
zrap_dt_zhd_r_ticket.ts_e2_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_40();
zrap_dt_zhd_r_ticket.tt_e2_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_41();
zrap_dt_zhd_r_ticket.ts_e2_upd = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_42();
zrap_dt_zhd_r_ticket.tt_e2_upd = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_42(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_upd");
zrap_dt_zhd_r_ticket.ts_e2_del = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_44();
zrap_dt_zhd_r_ticket.tt_e2_del = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_45();
zrap_dt_zhd_r_ticket.ts_e2_chg = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_46();
zrap_dt_zhd_r_ticket.tt_e2_chg = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_47();
zrap_dt_zhd_r_ticket.ts_e2_rimp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_48();
zrap_dt_zhd_r_ticket.tt_e2_rimp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_48(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_rimp");
zrap_dt_zhd_r_ticket.ts_e2_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_50();
zrap_dt_zhd_r_ticket.tt_e2_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_51();
zrap_dt_zhd_r_ticket.ts_e2_keys = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_52();
zrap_dt_zhd_r_ticket.tt_e2_keys = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_52(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_keys");
zrap_dt_zhd_r_ticket.ts_e2_lock = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_54();
zrap_dt_zhd_r_ticket.tt_e2_lock = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_54(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_lock");
zrap_dt_zhd_r_ticket.ts_e1_a1_imp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_56();
zrap_dt_zhd_r_ticket.tt_e1_a1_imp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_56(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a1_imp");
zrap_dt_zhd_r_ticket.ts_e1_a1_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_58();
zrap_dt_zhd_r_ticket.tt_e1_a1_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_58(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a1_res");
zrap_dt_zhd_r_ticket.ts_e1_a2_par = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_60();
zrap_dt_zhd_r_ticket.ts_e1_a2_imp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_61();
zrap_dt_zhd_r_ticket.tt_e1_a2_imp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_61(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a2_imp");
zrap_dt_zhd_r_ticket.ts_e1_a2_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_63();
zrap_dt_zhd_r_ticket.tt_e1_a2_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_63(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a2_res");
zrap_dt_zhd_r_ticket.ts_e1_a3_imp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_65();
zrap_dt_zhd_r_ticket.tt_e1_a3_imp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_65(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a3_imp");
zrap_dt_zhd_r_ticket.ts_e1_a3_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_67();
zrap_dt_zhd_r_ticket.tt_e1_a3_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_67(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a3_res");
zrap_dt_zhd_r_ticket.ts_e1_a4_imp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_69();
zrap_dt_zhd_r_ticket.tt_e1_a4_imp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_69(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a4_imp");
zrap_dt_zhd_r_ticket.ts_e1_a4_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_71();
zrap_dt_zhd_r_ticket.tt_e1_a4_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_71(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a4_res");
zrap_dt_zhd_r_ticket.ts_e1_b1_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_73();
zrap_dt_zhd_r_ticket.tt_e1_b1_cre = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_73(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_b1_cre");
zrap_dt_zhd_r_ticket.ts_e1_b1_rimp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_75();
zrap_dt_zhd_r_ticket.tt_e1_b1_rimp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_75(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_b1_rimp");
zrap_dt_zhd_r_ticket.tt_e1_b1_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_51();
zrap_dt_zhd_r_ticket.ts_e1_b1_link = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_77();
zrap_dt_zhd_r_ticket.tt_e1_b1_link = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_77(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_b1_link");
zrap_dt_zhd_r_ticket.ts_e1_gauth_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_79();
zrap_dt_zhd_r_ticket.ts_e1_gauth_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_79();
zrap_dt_zhd_r_ticket.ts_e1_iauth_req = new abap.types.Structure({
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_8()}, "zrap_dt_zhd_r_ticket=>ts_e1_iauth_req", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e1_iauth_r = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_81();
zrap_dt_zhd_r_ticket.tt_e1_iauth_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_81(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_iauth_res");
zrap_dt_zhd_r_ticket.ts_e1_feat = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_83();
zrap_dt_zhd_r_ticket.ts_e1_ifeat_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_83();
zrap_dt_zhd_r_ticket.ts_e1_ifeat_r = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_84();
zrap_dt_zhd_r_ticket.tt_e1_ifeat_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_84(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_ifeat_res");
zrap_dt_zhd_r_ticket.ts_e1_gfeat_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_86();
zrap_dt_zhd_r_ticket.ts_e1_gfeat_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_86();
zrap_dt_zhd_r_ticket.ts_e1_failr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_87();
zrap_dt_zhd_r_ticket.tt_e1_failed = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_88();
zrap_dt_zhd_r_ticket.ts_e1_repr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_89();
zrap_dt_zhd_r_ticket.tt_e1_reported = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_90();
zrap_dt_zhd_r_ticket.ts_e1_mapr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_91();
zrap_dt_zhd_r_ticket.tt_e1_mapped = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_92();
zrap_dt_zhd_r_ticket.ts_e2_b1_cre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_93();
zrap_dt_zhd_r_ticket.tt_e2_b1_cre = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_93(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_b1_cre");
zrap_dt_zhd_r_ticket.ts_e2_b1_rimp = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_95();
zrap_dt_zhd_r_ticket.tt_e2_b1_rimp = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_95(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_b1_rimp");
zrap_dt_zhd_r_ticket.tt_e2_b1_rres = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_25();
zrap_dt_zhd_r_ticket.ts_e2_b1_link = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_97();
zrap_dt_zhd_r_ticket.tt_e2_b1_link = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_97(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_b1_link");
zrap_dt_zhd_r_ticket.ts_e2_gauth_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_99();
zrap_dt_zhd_r_ticket.ts_e2_gauth_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_99();
zrap_dt_zhd_r_ticket.ts_e2_iauth_req = new abap.types.Structure({
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_iauth_req", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e2_iauth_r = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_101();
zrap_dt_zhd_r_ticket.tt_e2_iauth_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_101(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_iauth_res");
zrap_dt_zhd_r_ticket.ts_e2_feat = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_103();
zrap_dt_zhd_r_ticket.ts_e2_ifeat_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_103();
zrap_dt_zhd_r_ticket.ts_e2_ifeat_r = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_104();
zrap_dt_zhd_r_ticket.tt_e2_ifeat_res = abap.types.TableFactory.construct($t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_104(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_ifeat_res");
zrap_dt_zhd_r_ticket.ts_e2_gfeat_req = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_106();
zrap_dt_zhd_r_ticket.ts_e2_gfeat_res = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_106();
zrap_dt_zhd_r_ticket.ts_e2_path = new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_13()}, "zrap_dt_zhd_r_ticket=>ts_e2_path", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e2_failr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_108();
zrap_dt_zhd_r_ticket.tt_e2_failed = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_109();
zrap_dt_zhd_r_ticket.ts_e2_repr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_110();
zrap_dt_zhd_r_ticket.tt_e2_reported = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_111();
zrap_dt_zhd_r_ticket.ts_e2_mapr = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_112();
zrap_dt_zhd_r_ticket.tt_e2_mapped = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_113();
zrap_dt_zhd_r_ticket.ts_failed_early = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_114();
zrap_dt_zhd_r_ticket.ts_failed_late = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_114();
zrap_dt_zhd_r_ticket.ts_reported_early = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_115();
zrap_dt_zhd_r_ticket.ts_reported_late = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_115();
zrap_dt_zhd_r_ticket.ts_mapped_early = new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_92(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_113()}, "zrap_dt_zhd_r_ticket=>ts_mapped_early", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_e1_pre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_117();
zrap_dt_zhd_r_ticket.ts_e1_mapl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_118();
zrap_dt_zhd_r_ticket.tt_e1_mapl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_119();
zrap_dt_zhd_r_ticket.ts_e2_pre = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_120();
zrap_dt_zhd_r_ticket.ts_e2_mapl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_121();
zrap_dt_zhd_r_ticket.tt_e2_mapl = $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_122();
zrap_dt_zhd_r_ticket.ts_mapped_late = new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_119(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_122()}, "zrap_dt_zhd_r_ticket=>ts_mapped_late", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_request_change = new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_21(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_47()}, "zrap_dt_zhd_r_ticket=>ts_request_change", undefined, {}, {});
zrap_dt_zhd_r_ticket.ts_request_delete = new abap.types.Structure({
"ticket": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_19(),
"comment": $t_enJhcF9kdF96aGRfcl90aWNrZXQuaW50Zi5tanM_45()}, "zrap_dt_zhd_r_ticket=>ts_request_delete", undefined, {}, {});
export {zrap_dt_zhd_r_ticket};