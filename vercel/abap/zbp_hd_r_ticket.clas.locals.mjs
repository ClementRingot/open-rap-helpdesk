const {cx_root} = await import("./cx_root.clas.mjs");
const {cl_abap_behavior_handler} = await import("./cl_abap_behavior_handler.clas.mjs");
const {cl_abap_behavior_saver} = await import("./cl_abap_behavior_saver.clas.mjs");
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_0() { return new abap.types.Structure({
"new": new abap.types.Character(1, {}),
"in_progress": new abap.types.Character(1, {}),
"resolved": new abap.types.Character(1, {}),
"closed": new abap.types.Character(1, {})}, undefined, undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_1() { return new abap.types.Structure({
"takeover": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolve": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"reopen": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"close": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_act", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_2() { return new abap.types.Structure({
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_gauth_req", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"})}, "zrap_dt_zhd_r_ticket=>ts_e1_key", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_pky", undefined, {}, {"%key":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4()}, "zrap_dt_zhd_r_ticket=>ts_e1_tky", undefined, {}, {"%key":true,"%pky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_8() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%fail": new abap.types.Structure({
"cause": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"})}, "zrap_dt_zhd_r_ticket=>ts_fail", undefined, {}, {}),
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_1(),
"%assoc": new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_asc", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e1_failr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10() { return new abap.types.Structure({
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"})}, "zrap_dt_zhd_r_ticket=>ts_e2_key", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_11() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10()}, "zrap_dt_zhd_r_ticket=>ts_e2_pky", undefined, {}, {"%key":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_12() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_11()}, "zrap_dt_zhd_r_ticket=>ts_e2_tky", undefined, {}, {"%key":true,"%pky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16() { return new abap.types.Structure({
"ticket": abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_8(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_failed"),
"comment": abap.types.TableFactory.construct(new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_11(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_12(),
"%fail": new abap.types.Structure({
"cause": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"})}, "zrap_dt_zhd_r_ticket=>ts_fail", undefined, {}, {}),
"%create": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%assoc": new abap.types.Structure({
"_ticket": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_asc", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e2_failr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_failed")}, "zrap_dt_zhd_r_ticket=>ts_failed_early", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18() { return new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%msg": new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}),
"%element": new abap.types.Structure({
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
"_status": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_elem", undefined, {}, {}),
"%state_area": new abap.types.String({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E1_REPR-%STATE_AREA"}),
"%global": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_repr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_19() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_reported"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25() { return new abap.types.Structure({
"ticket": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_19(),
"comment": abap.types.TableFactory.construct(new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_11(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_12(),
"%msg": new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}),
"%element": new abap.types.Structure({
"ticketid": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commentno": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"commenttext": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdby": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"createdat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"locallastchangedat": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"_ticket": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e2_elem", undefined, {}, {}),
"%state_area": new abap.types.String({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>TS_E2_REPR-%STATE_AREA"}),
"%global": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%path": new abap.types.Structure({
"ticket": new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_tkyw", undefined, {}, {"%key":true,"%pky":true,"%tky":true})}, "zrap_dt_zhd_r_ticket=>ts_e2_path", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e2_repr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_reported"),
"%other": abap.types.TableFactory.construct(new abap.types.ABAPObject({qualifiedName: "IF_ABAP_BEHV_MESSAGE", RTTIName: "\\INTERFACE=IF_ABAP_BEHV_MESSAGE"}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_other")}, "zrap_dt_zhd_r_ticket=>ts_reported_early", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27() { return abap.types.TableFactory.construct(new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_keys", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_keys"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_28() { return new abap.types.Structure({
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_iauth_req", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_29() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%delete": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_1()}, "zrap_dt_zhd_r_ticket=>ts_e1_iauth_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_30() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_29(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_iauth_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_31() { return new abap.types.Structure({
"takeover": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"resolve": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"reopen": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"close": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ifc_act", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_33() { return new abap.types.Structure({
"dummy": new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_fc-dummy"})}, "zrap_dt_zhd_r_ticket=>ts_e1_fc", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_34() { return new abap.types.Structure({
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_31(),
"%assoc": new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ifc_asc", undefined, {}, {}),
"%field": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_33()}, "zrap_dt_zhd_r_ticket=>ts_e1_feat", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_35() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%update": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}),
"%action": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_31(),
"%assoc": new abap.types.Structure({
"_comment": new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"})}, "zrap_dt_zhd_r_ticket=>ts_e1_ifc_asc", undefined, {}, {}),
"%field": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_33(),
"%features": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_34()}, "zrap_dt_zhd_r_ticket=>ts_e1_ifeat_r", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%features":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_36() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_35(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_ifeat_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_38() { return abap.types.TableFactory.construct(new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_a1_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a1_imp"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_39() { return new abap.types.Structure({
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
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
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
"%data": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_39()}, "zrap_dt_zhd_r_ticket=>ts_e1_rres", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_41() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%param": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40()}, "zrap_dt_zhd_r_ticket=>ts_e1_a1_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_42() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_41(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a1_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47() { return new abap.types.Structure({
"ticket": abap.types.TableFactory.construct(new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_mapr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_mapped"),
"comment": abap.types.TableFactory.construct(new abap.types.Structure({
"%cid": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_11(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_12()}, "zrap_dt_zhd_r_ticket=>ts_e2_mapr", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_mapped")}, "zrap_dt_zhd_r_ticket=>ts_mapped_early", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_49() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%param": new abap.types.Structure({
"resolution": new abap.types.Character(255, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_a2_par-resolution"})}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_par", undefined, {}, {})}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_50() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_49(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a2_imp"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_51() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%param": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40()}, "zrap_dt_zhd_r_ticket=>ts_e1_a2_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_52() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_51(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a2_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_54() { return abap.types.TableFactory.construct(new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_a3_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a3_imp"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_55() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%param": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40()}, "zrap_dt_zhd_r_ticket=>ts_e1_a3_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_56() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_55(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a3_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_58() { return abap.types.TableFactory.construct(new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5()}, "zrap_dt_zhd_r_ticket=>ts_e1_a4_imp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a4_imp"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_59() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%param": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40()}, "zrap_dt_zhd_r_ticket=>ts_e1_a4_res", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_60() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_59(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_a4_res"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_rres"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_62() { return new abap.types.Structure({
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
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
"%control": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_62()}, "zrap_dt_zhd_r_ticket=>ts_e1_rimp", undefined, {}, {"%key":true,"%pky":true,"%tky":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_rimp"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65() { return new abap.types.Structure({
"%cid_ref": new abap.types.Character(80, {"qualifiedName":"zrap_dt_zhd_r_ticket=>cid"}),
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_4(),
"%tky": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_5(),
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
"%data": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_39(),
"%control": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_62()}, "zrap_dt_zhd_r_ticket=>ts_e1_upd", undefined, {}, {"%key":true,"%pky":true,"%tky":true,"%data":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66() { return abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_upd"); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_74() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%tmp": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3(),
"%pre": new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%tmp": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_pre", undefined, {"%tmp":"_tmp"}, {"%tmp":true}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e1_key-ticketid"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_3()}, "zrap_dt_zhd_r_ticket=>ts_e1_mapl", undefined, {"%tmp":"_tmp"}, {"%tmp":true,"%pre":true,"%key":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_77() { return new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno_tmp": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%tmp": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10(),
"%pre": new abap.types.Structure({
"%pid": new abap.types.Hex({length: 16, qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>PID"}),
"ticketid_tmp": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno_tmp": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%tmp": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10()}, "zrap_dt_zhd_r_ticket=>ts_e2_pre", undefined, {"%tmp":"_tmp"}, {"%tmp":true}),
"ticketid": new abap.types.Numc({length: 8, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-ticketid"}),
"commentno": new abap.types.Numc({length: 4, qualifiedName: "zrap_dt_zhd_r_ticket=>ts_e2_key-commentno"}),
"%key": $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_10()}, "zrap_dt_zhd_r_ticket=>ts_e2_mapl", undefined, {"%tmp":"_tmp"}, {"%tmp":true,"%pre":true,"%key":true}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_79() { return new abap.types.Structure({
"ticket": abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_74(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e1_mapl"),
"comment": abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_77(), {"withHeader":false,"keyType":"DEFAULT","primaryKey":{"name":"primary_key","type":"STANDARD","isUnique":false,"keyFields":[]},"secondary":[]}, "zrap_dt_zhd_r_ticket=>tt_e2_mapl")}, "zrap_dt_zhd_r_ticket=>ts_mapped_late", undefined, {}, {}); }
function $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_80() { return new abap.types.Structure({
"ticket_id": new abap.types.Numc({length: 8, qualifiedName: "ty_counter-ticket_id"}),
"last": new abap.types.Numc({length: 4, qualifiedName: "ty_counter-last"})}, "ty_counter", undefined, {}, {}); }
class lhc_ticket extends cl_abap_behavior_handler {
  static STATIC_SUPER = cl_abap_behavior_handler;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CLAS-ZBP_HD_R_TICKET-LHC_TICKET';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {"TICKET_STATUS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_0();}, "visibility": "I", "is_constant": "X", "is_class": "X"}};
  static METHODS = {"GET_GLOBAL_AUTHORIZATIONS": {"visibility": "I", "parameters": {"REQUESTED_AUTHORIZATIONS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_2();}, "is_optional": " ", "parm_kind": "I", "type_name": "StructureType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_2();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "GET_INSTANCE_AUTHORIZATIONS": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "REQUESTED_AUTHORIZATIONS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_28();}, "is_optional": " ", "parm_kind": "I", "type_name": "StructureType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_30();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "GET_INSTANCE_FEATURES": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "REQUESTED_FEATURES": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_34();}, "is_optional": " ", "parm_kind": "I", "type_name": "StructureType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_36();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "TAKEOVER": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_38();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_42();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "MAPPED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "RESOLVE": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_50();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_52();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "MAPPED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "REOPEN": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_54();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_56();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "MAPPED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "CLOSE": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_58();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "RESULT": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_60();}, "is_optional": " ", "parm_kind": "C", "type_name": "TableType"}, "MAPPED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "SETDEFAULTS": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "SETTEAM": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "VALIDATECATEGORY": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}},
  "VALIDATEPRIORITY": {"visibility": "I", "parameters": {"KEYS": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27();}, "is_optional": " ", "parm_kind": "I", "type_name": "TableType"}, "FAILED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}}};
  constructor() {
    const sup = super();
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = Object.create(sup.FRIENDS_ACCESS_INSTANCE || null);
    this.FRIENDS_ACCESS_INSTANCE["SUPER"] = sup.FRIENDS_ACCESS_INSTANCE;
    this.FRIENDS_ACCESS_INSTANCE["get_global_authorizations"] = this.#get_global_authorizations.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["get_instance_authorizations"] = this.#get_instance_authorizations.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["get_instance_features"] = this.#get_instance_features.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["takeover"] = this.#takeover.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["resolve"] = this.#resolve.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["reopen"] = this.#reopen.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["close"] = this.#close.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["setdefaults"] = this.#setdefaults.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["setteam"] = this.#setteam.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["validatecategory"] = this.#validatecategory.bind(this);
    this.FRIENDS_ACCESS_INSTANCE["validatepriority"] = this.#validatepriority.bind(this);
    this.ticket_status = lhc_ticket.ticket_status;
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async #get_global_authorizations(INPUT) {
    let requested_authorizations = INPUT?.requested_authorizations;
    if (requested_authorizations?.getQualifiedName === undefined || requested_authorizations.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TS_E1_GAUTH_REQ") { requested_authorizations = undefined; }
    if (requested_authorizations === undefined) { requested_authorizations = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_2().set(INPUT.requested_authorizations); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_2();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    if (abap.compare.eq(requested_authorizations.get()["%create"], abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      if (abap.Classes['KERNEL_AUTHORITY_CHECK'] === undefined) throw new Error("AuthorityCheck, kernel class missing");
      await abap.Classes['KERNEL_AUTHORITY_CHECK'].call({object: abap.CharacterFactory.get(9, 'ZAO_HDTKT'),fields: [{id: abap.CharacterFactory.get(5, 'ACTVT'), field: abap.CharacterFactory.get(2, '01')}, {id: abap.CharacterFactory.get(8, 'ZHD_TEAM'), dummy: true}]});
      result.get()["%create"].set((new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
        if (abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) { return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed; }
        return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().unauthorized;
      })())));
    }
    if (abap.compare.eq(requested_authorizations.get()["%update"], abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      result.get()["%update"].set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed);
    }
    if (abap.compare.eq(requested_authorizations.get()["%action"].get().takeover, abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      result.get()["%action"].get().takeover.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed);
    }
    if (abap.compare.eq(requested_authorizations.get()["%action"].get().resolve, abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      result.get()["%action"].get().resolve.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed);
    }
    if (abap.compare.eq(requested_authorizations.get()["%action"].get().reopen, abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      result.get()["%action"].get().reopen.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed);
    }
    if (abap.compare.eq(requested_authorizations.get()["%action"].get().close, abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      result.get()["%action"].get().close.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed);
    }
    if (abap.compare.eq(requested_authorizations.get()["%delete"], abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on)) {
      if (abap.Classes['KERNEL_AUTHORITY_CHECK'] === undefined) throw new Error("AuthorityCheck, kernel class missing");
      await abap.Classes['KERNEL_AUTHORITY_CHECK'].call({object: abap.CharacterFactory.get(9, 'ZAO_HDTKT'),fields: [{id: abap.CharacterFactory.get(5, 'ACTVT'), field: abap.CharacterFactory.get(2, '06')}, {id: abap.CharacterFactory.get(8, 'ZHD_TEAM'), dummy: true}]});
      result.get()["%delete"].set((new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
        if (abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) { return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed; }
        return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().unauthorized;
      })())));
    }
  }
  async #get_instance_authorizations(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let requested_authorizations = INPUT?.requested_authorizations;
    if (requested_authorizations?.getQualifiedName === undefined || requested_authorizations.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TS_E1_IAUTH_REQ") { requested_authorizations = undefined; }
    if (requested_authorizations === undefined) { requested_authorizations = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_28().set(INPUT.requested_authorizations); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_30();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let ticket = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40();
    let owner = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    let agent = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    let manager = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    let requester_or_agent = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"});
    let agent_only = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"});
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`TEAM CREATEDBY`), keys: (await (async () => {
      const unique1 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique2 = keys;
      for (const unique3 of unique2.array()) {
        const unique4 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique3, unique4);
        abap.statements.insertInternal({table: unique1, data: unique4});
      }
      return unique1;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end({failed: failed});
    for await (const unique5 of abap.statements.loop(tickets)) {
      ticket.set(unique5);
      owner.set(abap.builtin.xsdbool(abap.compare.eq(ticket.get().createdby, abap.builtin.sy.get().uname)));
      if (abap.Classes['KERNEL_AUTHORITY_CHECK'] === undefined) throw new Error("AuthorityCheck, kernel class missing");
      await abap.Classes['KERNEL_AUTHORITY_CHECK'].call({object: abap.CharacterFactory.get(9, 'ZAO_HDTKT'),fields: [{id: abap.CharacterFactory.get(5, 'ACTVT'), field: abap.CharacterFactory.get(2, '02')}, {id: abap.CharacterFactory.get(8, 'ZHD_TEAM'), field: ticket.get().team}]});
      agent.set(abap.builtin.xsdbool(abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))));
      if (abap.Classes['KERNEL_AUTHORITY_CHECK'] === undefined) throw new Error("AuthorityCheck, kernel class missing");
      await abap.Classes['KERNEL_AUTHORITY_CHECK'].call({object: abap.CharacterFactory.get(9, 'ZAO_HDTKT'),fields: [{id: abap.CharacterFactory.get(5, 'ACTVT'), field: abap.CharacterFactory.get(2, '06')}, {id: abap.CharacterFactory.get(8, 'ZHD_TEAM'), field: ticket.get().team}]});
      manager.set(abap.builtin.xsdbool(abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))));
      requester_or_agent.set((new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}).set(await (async () => {
        if (abap.compare.eq(owner, abap.builtin.abap_true) || abap.compare.eq(agent, abap.builtin.abap_true)) { return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed; }
        return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().unauthorized;
      })())));
      agent_only.set((new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}).set(await (async () => {
        if (abap.compare.eq(agent, abap.builtin.abap_true)) { return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed; }
        return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().unauthorized;
      })())));
      abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_29().setField("%tky", ticket.get()["%tky"]).setField("%update", requester_or_agent).setField("%delete", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
        if (abap.compare.eq(manager, abap.builtin.abap_true)) { return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().allowed; }
        return abap.Classes['IF_ABAP_BEHV'].if_abap_behv$auth.get().unauthorized;
      })()))).setField("%action-takeover", agent_only).setField("%action-resolve", agent_only).setField("%action-reopen", requester_or_agent).setField("%action-close", requester_or_agent), target: result});
    }
  }
  async #get_instance_features(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let requested_features = INPUT?.requested_features;
    if (requested_features?.getQualifiedName === undefined || requested_features.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TS_E1_FEAT") { requested_features = undefined; }
    if (requested_features === undefined) { requested_features = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_34().set(INPUT.requested_features); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_36();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`STATUS ASSIGNEDTO`), keys: (await (async () => {
      const unique6 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique7 = keys;
      for (const unique8 of unique7.array()) {
        const unique9 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique8, unique9);
        abap.statements.insertInternal({table: unique6, data: unique9});
      }
      return unique6;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end({failed: failed});
    result.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_36();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();let open = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});open.set(abap.builtin.xsdbool(abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().new) || abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().in_progress)));let enabled = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"});enabled.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$fc.get().o.get().enabled);let disabled = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"});disabled.set(abap.Classes['IF_ABAP_BEHV'].if_abap_behv$fc.get().o.get().disabled);
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_35().setField("%tky", ticket.get()["%tky"]).setField("%update", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.eq(open, abap.builtin.abap_true)) { return enabled; }
          return disabled;
        })()))).setField("%assoc-_comment", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.ne(ticket.get().status, lhc_ticket.ticket_status.get().closed)) { return enabled; }
          return disabled;
        })()))).setField("%action-takeover", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().new) || (abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().in_progress) && abap.compare.ne(ticket.get().assignedto, abap.builtin.sy.get().uname))) { return enabled; }
          return disabled;
        })()))).setField("%action-resolve", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().in_progress)) { return enabled; }
          return disabled;
        })()))).setField("%action-reopen", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().resolved)) { return enabled; }
          return disabled;
        })()))).setField("%action-close", (new abap.types.Hex({qualifiedName: "ZRAP_DT_ZHD_R_TICKET=>FLAG"}).set(await (async () => {
          if (abap.compare.eq(ticket.get().status, lhc_ticket.ticket_status.get().resolved)) { return enabled; }
          return disabled;
        })()))));
      }
      return VAL;
    })());
  }
  async #takeover(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_A1_IMP") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_38().set(INPUT.keys); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_42();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let mapped = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`STATUS ASSIGNEDTO`), rows: await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
      for await (const unique1 of abap.statements.loop(keys)) {
        const key = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", key.get()["%tky"]).setField("status", lhc_ticket.ticket_status.get().in_progress).setField("assignedto", abap.builtin.sy.get().uname));
      }
      return VAL;
    })()});
    await abap.Classes['ZRAP_EML'].end();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`*`), keys: (await (async () => {
      const unique10 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique11 = keys;
      for (const unique12 of unique11.array()) {
        const unique13 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique12, unique13);
        abap.statements.insertInternal({table: unique10, data: unique13});
      }
      return unique10;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    result.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_42();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_41().setField("%tky", ticket.get()["%tky"]).setField("%param", ticket));
      }
      return VAL;
    })());
    reported.get().ticket.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_19();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%msg", (await this.new_message({id: abap.CharacterFactory.get(10, 'ZHD_TICKET'), number: abap.CharacterFactory.get(3, '003'), severity: abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().success, v1: ticket.get().ticketid, v2: abap.builtin.sy.get().uname, obj: 1}))));
      }
      return VAL;
    })());
  }
  async #resolve(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_A2_IMP") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_50().set(INPUT.keys); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_52();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let mapped = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let key = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_49();
    let updates = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
    for await (const unique14 of abap.statements.loop(keys)) {
      key.set(unique14);
      if (abap.compare.initial(key.get()["%param"].get().resolution)) {
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_8().setField("%tky", key.get()["%tky"]), target: failed.get().ticket});
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", key.get()["%tky"]).setField("%msg", (await this.new_message({id: abap.CharacterFactory.get(10, 'ZHD_TICKET'), number: abap.CharacterFactory.get(3, '004'), severity: abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().error, obj: 1}))), target: reported.get().ticket});
        continue;
      }
      abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", key.get()["%tky"]).setField("status", lhc_ticket.ticket_status.get().resolved).setField("resolution", key.get()["%param"].get().resolution), target: updates});
    }
    if (!(abap.compare.initial(updates) === false)) {
      return;
    }
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`STATUS RESOLUTION`), rows: updates});
    await abap.Classes['ZRAP_EML'].end();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`*`), keys: (await (async () => {
      const unique15 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique16 = updates;
      for (const unique17 of unique16.array()) {
        const unique18 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique17, unique18);
        abap.statements.insertInternal({table: unique15, data: unique18});
      }
      return unique15;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    result.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_52();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_51().setField("%tky", ticket.get()["%tky"]).setField("%param", ticket));
      }
      return VAL;
    })());
    reported.get().ticket.set(await (async () => {
      const VAL = reported.get().ticket.clone();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%msg", (await this.new_message({id: abap.CharacterFactory.get(10, 'ZHD_TICKET'), number: abap.CharacterFactory.get(3, '005'), severity: abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().success, v1: ticket.get().ticketid, obj: 1}))));
      }
      return VAL;
    })());
  }
  async #reopen(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_A3_IMP") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_54().set(INPUT.keys); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_56();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let mapped = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`STATUS RESOLUTION`), rows: await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
      for await (const unique1 of abap.statements.loop(keys)) {
        const key = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", key.get()["%tky"]).setField("status", lhc_ticket.ticket_status.get().in_progress).setField("resolution", abap.CharacterFactory.get(1, '')));
      }
      return VAL;
    })()});
    await abap.Classes['ZRAP_EML'].end();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`*`), keys: (await (async () => {
      const unique19 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique20 = keys;
      for (const unique21 of unique20.array()) {
        const unique22 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique21, unique22);
        abap.statements.insertInternal({table: unique19, data: unique22});
      }
      return unique19;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    result.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_56();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_55().setField("%tky", ticket.get()["%tky"]).setField("%param", ticket));
      }
      return VAL;
    })());
  }
  async #close(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_A4_IMP") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_58().set(INPUT.keys); }
    let result = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_60();
    if (INPUT && INPUT.result) {result = INPUT.result;}
    let mapped = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_47();
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`STATUS`), rows: await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
      for await (const unique1 of abap.statements.loop(keys)) {
        const key = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", key.get()["%tky"]).setField("status", lhc_ticket.ticket_status.get().closed));
      }
      return VAL;
    })()});
    await abap.Classes['ZRAP_EML'].end();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`*`), keys: (await (async () => {
      const unique23 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique24 = keys;
      for (const unique25 of unique24.array()) {
        const unique26 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique25, unique26);
        abap.statements.insertInternal({table: unique23, data: unique26});
      }
      return unique23;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    result.set(await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_60();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_59().setField("%tky", ticket.get()["%tky"]).setField("%param", ticket));
      }
      return VAL;
    })());
  }
  async #setdefaults(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`STATUS PRIORITY`), keys: (await (async () => {
      const unique27 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique28 = keys;
      for (const unique29 of unique28.array()) {
        const unique30 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique29, unique30);
        abap.statements.insertInternal({table: unique27, data: unique30});
      }
      return unique27;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    await abap.statements.deleteInternal(tickets,{where: async (I) => {return abap.compare.initial(I.status) === false;}});
    if (!(abap.compare.initial(tickets) === false)) {
      return;
    }
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`STATUS PRIORITY`), rows: await (async () => {
      const VAL = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
      for await (const unique1 of abap.statements.loop(tickets)) {
        const ticket = unique1.clone();
        VAL.appendThis($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", ticket.get()["%tky"]).setField("status", lhc_ticket.ticket_status.get().new).setField("priority", (new abap.types.Character(1, {"qualifiedName":"zrap_dt_zhd_r_ticket=>ts_e1_data-priority"}).set(await (async () => {
          if (abap.compare.initial(ticket.get().priority)) { return abap.CharacterFactory.get(1, '3'); }
          return ticket.get().priority;
        })()))));
      }
      return VAL;
    })()});
    await abap.Classes['ZRAP_EML'].end();
  }
  async #setteam(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let categories = abap.types.TableFactory.construct(new abap.types.Structure({
    "category": new abap.types.Character(10, {}),
    "team": new abap.types.Character(10, {})}, undefined, undefined, {}, {}), {"withHeader":false,"keyType":"EMPTY"});
    let ticket = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40();
    let category = new abap.types.Structure({
    "category": new abap.types.Character(10, {}),
    "team": new abap.types.Character(10, {})}, undefined, undefined, {}, {});
    let team = new abap.types.Character(10, {});
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`CATEGORY TEAM`), keys: (await (async () => {
      const unique31 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique32 = keys;
      for (const unique33 of unique32.array()) {
        const unique34 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique33, unique34);
        abap.statements.insertInternal({table: unique31, data: unique34});
      }
      return unique31;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    if (!(abap.compare.initial(tickets) === false)) {
      return;
    }
    if (tickets.array().length === 0) {
      await abap.statements.select(categories, {select: "SELECT \"category\", \"team\" FROM " + abap.buildDbTableName("zhd_category") + "", primaryKey: ["category"]});
    } else {
      const unique36 = tickets.array();
      categories.clear();
      const unique37 = (unique35) => "(\"category\" = '" + abap.sqlEscape(unique35.get().category.get()) + "')";
      for (let unique38 = 0; unique38 < unique36.length; unique38 += 50) {
        const unique38where = unique36.slice(unique38, unique38 + 50).map(unique37).join(" OR ");
        await abap.statements.select(categories, {select: "SELECT \"category\", \"team\" FROM " + abap.buildDbTableName("zhd_category") + " WHERE " + unique38where + " ", primaryKey: ["category"]}, {appending: true});
      }
      if (!(categories instanceof abap.types.HashedTable) && categories.getOptions()?.primaryKey?.type !== "SORTED") {
        abap.statements.sort(categories, {by: Object.keys(categories.getRowType().get()).map(k => { return {component: k}; })});
        await abap.statements.deleteInternal(categories, {adjacent: true, allFields: true});
      }
      const unique38max = 0;
      if (unique38max > 0 && categories.getArrayLength() > unique38max) {
        if (categories instanceof abap.types.HashedTable) {
          for (const unique38row of categories.array().slice(unique38max)) {
            await abap.statements.deleteInternal(categories, {fromValue: unique38row});
          }
        } else {
          while (categories.getArrayLength() > unique38max) {
            categories.deleteIndex(categories.getArrayLength() - 1);
          }
        }
      }
      abap.builtin.sy.get().dbcnt.set(categories.getArrayLength());
    }
    let updates = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_66();
    for await (const unique39 of abap.statements.loop(tickets)) {
      ticket.set(unique39);
      abap.statements.readTable(categories,{into: category,
        withKey: (i) => {return abap.compare.eq(i.category, ticket.get().category);},
        withKeyValue: [{key: (i) => {return i.category}, value: ticket.get().category}],
        usesTableLine: false,
        withKeySimple: {"category": ticket.get().category}});
      team.set((new abap.types.Character(10, {}).set(await (async () => {
        if (abap.compare.eq(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) { return category.get().team; }
        return abap.CharacterFactory.get(1, '');
      })())));
      if (abap.compare.ne(team, ticket.get().team)) {
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_65().setField("%tky", ticket.get()["%tky"]).setField("team", team), target: updates});
      }
    }
    if (!(abap.compare.initial(updates) === false)) {
      return;
    }
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].modify({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), operation: new abap.types.String().set(`UPDATE`), fields: new abap.types.String().set(`TEAM`), rows: updates});
    await abap.Classes['ZRAP_EML'].end();
  }
  async #validatecategory(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let categories = abap.types.TableFactory.construct(new abap.types.Structure({
    "category": new abap.types.Character(10, {})}, undefined, undefined, {}, {}), {"withHeader":false,"keyType":"EMPTY"});
    let ticket = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`CATEGORY`), keys: (await (async () => {
      const unique40 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique41 = keys;
      for (const unique42 of unique41.array()) {
        const unique43 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique42, unique43);
        abap.statements.insertInternal({table: unique40, data: unique43});
      }
      return unique40;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    if (!(abap.compare.initial(tickets) === false)) {
      return;
    }
    if (tickets.array().length === 0) {
      await abap.statements.select(categories, {select: "SELECT \"category\" FROM " + abap.buildDbTableName("zhd_category") + "", primaryKey: ["category"]});
    } else {
      const unique45 = tickets.array();
      categories.clear();
      const unique46 = (unique44) => "(\"category\" = '" + abap.sqlEscape(unique44.get().category.get()) + "')";
      for (let unique47 = 0; unique47 < unique45.length; unique47 += 50) {
        const unique47where = unique45.slice(unique47, unique47 + 50).map(unique46).join(" OR ");
        await abap.statements.select(categories, {select: "SELECT \"category\" FROM " + abap.buildDbTableName("zhd_category") + " WHERE " + unique47where + " ", primaryKey: ["category"]}, {appending: true});
      }
      if (!(categories instanceof abap.types.HashedTable) && categories.getOptions()?.primaryKey?.type !== "SORTED") {
        abap.statements.sort(categories, {by: Object.keys(categories.getRowType().get()).map(k => { return {component: k}; })});
        await abap.statements.deleteInternal(categories, {adjacent: true, allFields: true});
      }
      const unique47max = 0;
      if (unique47max > 0 && categories.getArrayLength() > unique47max) {
        if (categories instanceof abap.types.HashedTable) {
          for (const unique47row of categories.array().slice(unique47max)) {
            await abap.statements.deleteInternal(categories, {fromValue: unique47row});
          }
        } else {
          while (categories.getArrayLength() > unique47max) {
            categories.deleteIndex(categories.getArrayLength() - 1);
          }
        }
      }
      abap.builtin.sy.get().dbcnt.set(categories.getArrayLength());
    }
    for await (const unique48 of abap.statements.loop(tickets)) {
      ticket.set(unique48);
      abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%state_area", abap.CharacterFactory.get(17, 'VALIDATE_CATEGORY')), target: reported.get().ticket});
      if (abap.compare.ne(await abap.builtin.line_exists(async () => {{val: (await abap.operators.tableExpression(categories, {withKey: async (i) => {return abap.compare.eq(i.category, ticket.get().category);}, usesTableLine: false }))}}), abap.builtin.abap_true)) {
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_8().setField("%tky", ticket.get()["%tky"]), target: failed.get().ticket});
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%state_area", abap.CharacterFactory.get(17, 'VALIDATE_CATEGORY')).setField("%element-category", abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on).setField("%msg", (await this.new_message({id: abap.CharacterFactory.get(10, 'ZHD_TICKET'), number: abap.CharacterFactory.get(3, '001'), severity: abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().error, v1: ticket.get().category, obj: 1}))), target: reported.get().ticket});
      }
    }
  }
  async #validatepriority(INPUT) {
    let keys = INPUT?.keys;
    if (keys?.getQualifiedName === undefined || keys.getQualifiedName() !== "ZRAP_DT_ZHD_R_TICKET=>TT_E1_KEYS") { keys = undefined; }
    if (keys === undefined) { keys = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_27().set(INPUT.keys); }
    let failed = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_16();
    if (INPUT && INPUT.failed) {failed = INPUT.failed;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let priorities = abap.types.TableFactory.construct(new abap.types.Structure({
    "priority": new abap.types.Character(1, {})}, undefined, undefined, {}, {}), {"withHeader":false,"keyType":"EMPTY"});
    let ticket = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_40();
    let tickets = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_61();
    await abap.Classes['ZRAP_EML'].begin({bdef: new abap.types.String().set(`ZHD_R_TICKET`), local: abap.builtin.abap_true});
    await abap.Classes['ZRAP_EML'].read({bdef: new abap.types.String().set(`ZHD_R_TICKET`), entity: new abap.types.String().set(`ZHD_R_TICKET`), fields: new abap.types.String().set(`PRIORITY`), keys: (await (async () => {
      const unique49 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_64();
      const unique50 = keys;
      for (const unique51 of unique50.array()) {
        const unique52 = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_63();
        abap.statements.moveCorresponding(unique51, unique52);
        abap.statements.insertInternal({table: unique49, data: unique52});
      }
      return unique49;
    })()), result: tickets});
    await abap.Classes['ZRAP_EML'].end();
    if (!(abap.compare.initial(tickets) === false)) {
      return;
    }
    if (tickets.array().length === 0) {
      await abap.statements.select(priorities, {select: "SELECT \"priority\" FROM " + abap.buildDbTableName("zhd_priority") + "", primaryKey: ["priority"]});
    } else {
      const unique54 = tickets.array();
      priorities.clear();
      const unique55 = (unique53) => "(\"priority\" = '" + abap.sqlEscape(unique53.get().priority.get()) + "')";
      for (let unique56 = 0; unique56 < unique54.length; unique56 += 50) {
        const unique56where = unique54.slice(unique56, unique56 + 50).map(unique55).join(" OR ");
        await abap.statements.select(priorities, {select: "SELECT \"priority\" FROM " + abap.buildDbTableName("zhd_priority") + " WHERE " + unique56where + " ", primaryKey: ["priority"]}, {appending: true});
      }
      if (!(priorities instanceof abap.types.HashedTable) && priorities.getOptions()?.primaryKey?.type !== "SORTED") {
        abap.statements.sort(priorities, {by: Object.keys(priorities.getRowType().get()).map(k => { return {component: k}; })});
        await abap.statements.deleteInternal(priorities, {adjacent: true, allFields: true});
      }
      const unique56max = 0;
      if (unique56max > 0 && priorities.getArrayLength() > unique56max) {
        if (priorities instanceof abap.types.HashedTable) {
          for (const unique56row of priorities.array().slice(unique56max)) {
            await abap.statements.deleteInternal(priorities, {fromValue: unique56row});
          }
        } else {
          while (priorities.getArrayLength() > unique56max) {
            priorities.deleteIndex(priorities.getArrayLength() - 1);
          }
        }
      }
      abap.builtin.sy.get().dbcnt.set(priorities.getArrayLength());
    }
    for await (const unique57 of abap.statements.loop(tickets)) {
      ticket.set(unique57);
      abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%state_area", abap.CharacterFactory.get(17, 'VALIDATE_PRIORITY')), target: reported.get().ticket});
      if (abap.compare.ne(await abap.builtin.line_exists(async () => {{val: (await abap.operators.tableExpression(priorities, {withKey: async (i) => {return abap.compare.eq(i.priority, ticket.get().priority);}, usesTableLine: false }))}}), abap.builtin.abap_true)) {
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_8().setField("%tky", ticket.get()["%tky"]), target: failed.get().ticket});
        abap.statements.append({source: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_18().setField("%tky", ticket.get()["%tky"]).setField("%state_area", abap.CharacterFactory.get(17, 'VALIDATE_PRIORITY')).setField("%element-priority", abap.Classes['IF_ABAP_BEHV'].if_abap_behv$mk.get().on).setField("%msg", (await this.new_message({id: abap.CharacterFactory.get(10, 'ZHD_TICKET'), number: abap.CharacterFactory.get(3, '002'), severity: abap.Classes['IF_ABAP_BEHV_MESSAGE'].if_abap_behv_message$severity.get().error, v1: ticket.get().priority, obj: 1}))), target: reported.get().ticket});
      }
    }
  }
}
abap.Classes['CLAS-ZBP_HD_R_TICKET-LHC_TICKET'] = lhc_ticket;
lhc_ticket.ticket_status = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_0();
lhc_ticket.ticket_status.get().new.set('N');
lhc_ticket.ticket_status.get().in_progress.set('P');
lhc_ticket.ticket_status.get().resolved.set('R');
lhc_ticket.ticket_status.get().closed.set('C');
class lsc_zhd_r_ticket extends cl_abap_behavior_saver {
  static STATIC_SUPER = cl_abap_behavior_saver;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CLAS-ZBP_HD_R_TICKET-LSC_ZHD_R_TICKET';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"ADJUST_NUMBERS": {"visibility": "O", "parameters": {"MAPPED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_79();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}, "REPORTED": {"type": () => {return $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();}, "is_optional": " ", "parm_kind": "C", "type_name": "StructureType"}}}};
  constructor() {
    const sup = super();
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = Object.create(sup.FRIENDS_ACCESS_INSTANCE || null);
    this.FRIENDS_ACCESS_INSTANCE["SUPER"] = sup.FRIENDS_ACCESS_INSTANCE;
    this.FRIENDS_ACCESS_INSTANCE["adjust_numbers"] = this.adjust_numbers.bind(this);
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async adjust_numbers(INPUT) {
    let mapped = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_79();
    if (INPUT && INPUT.mapped) {mapped = INPUT.mapped;}
    let reported = $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_25();
    if (INPUT && INPUT.reported) {reported = INPUT.reported;}
    let last_number = new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"});
    let quantity = new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});
    let error = new abap.types.ABAPObject({qualifiedName: "CX_NUMBER_RANGES", RTTIName: "\\CLASS=CX_NUMBER_RANGES"});
    let fs_ticket_ = new abap.types.FieldSymbol($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_74());let fs_comment_ = new abap.types.FieldSymbol($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_77());let fs_counter_ = new abap.types.FieldSymbol($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_80());let next_ticket = new abap.types.Numc({length: 8});
    if (abap.compare.initial(mapped.get().ticket) === false) {
      try {
        await abap.Classes['CL_NUMBERRANGE_RUNTIME'].number_get({nr_range_nr: abap.CharacterFactory.get(2, '01'), object: abap.CharacterFactory.get(10, 'ZHD_TICKET'), quantity: new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"}).set(abap.builtin.lines({val: mapped.get().ticket})), number: last_number, returned_quantity: quantity});
      } catch (e) {
        if ((abap.Classes['CX_NUMBER_RANGES'] && e instanceof abap.Classes['CX_NUMBER_RANGES'])) {
          error.set(e);
          throw error.get();
        } else {
          throw e;
        }
      }
      next_ticket.set(abap.operators.minus(last_number,quantity));
      for await (const unique58 of abap.statements.loop(mapped.get().ticket)) {
        fs_ticket_.assign(unique58);
        next_ticket.set(abap.operators.add(next_ticket,abap.IntegerFactory.get(1)));
        fs_ticket_.get().ticketid.set(next_ticket);
      }
    }
    let counters = abap.types.TableFactory.construct($t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_80(), {"withHeader":false,"keyType":"USER","primaryKey":{"name":"primary_key","type":"SORTED","isUnique":true,"keyFields":["TICKET_ID"]},"secondary":[]}, "");
    let last_comment = new abap.types.Numc({length: 4});
    for await (const unique59 of abap.statements.loop(mapped.get().comment)) {
      fs_comment_.assign(unique59);
      fs_comment_.get().ticketid.set(fs_comment_.get()["%tmp"].get().ticketid);
      for await (const unique60 of abap.statements.loop(mapped.get().ticket,{where: async (I) => {return abap.compare.eq(I["%tmp"].get().ticketid, fs_comment_.get()["%tmp"].get().ticketid);}})) {
        fs_ticket_.assign(unique60);
        fs_comment_.get().ticketid.set(fs_ticket_.get().ticketid);
      }
      abap.statements.readTable(counters,{withTableKey: true,
        assigning: fs_counter_,
        withKey: (i) => {return abap.compare.eq(i.ticket_id, fs_comment_.get().ticketid);},
        withKeyValue: [{key: (i) => {return i.ticket_id}, value: fs_comment_.get().ticketid}],
        usesTableLine: false,
        withKeySimple: {"ticket_id": fs_comment_.get().ticketid}});
      if (abap.compare.ne(abap.builtin.sy.get().subrc, abap.IntegerFactory.get(0))) {
        await abap.statements.select(last_comment, {select: "SELECT MAX( comment_no )  FROM " + abap.buildDbTableName("zhd_comment") + " WHERE \"ticket_id\" = '" + abap.sqlEscape(fs_comment_.get().ticketid.get()) + "'", primaryKey: ["ticket_id","comment_no"]});
        abap.statements.insertInternal({data: $t_emJwX2hkX3JfdGlja2V0LmNsYXMubG9jYWxzLm1qcw_80().setField("ticket_id", fs_comment_.get().ticketid).setField("last", last_comment), assigning: fs_counter_, table: counters});
      }
      fs_counter_.get().last.set(abap.operators.add(fs_counter_.get().last,abap.IntegerFactory.get(1)));
      fs_comment_.get().commentno.set(fs_counter_.get().last);
    }
  }
}
abap.Classes['CLAS-ZBP_HD_R_TICKET-LSC_ZHD_R_TICKET'] = lsc_zhd_r_ticket;
export {lhc_ticket, lsc_zhd_r_ticket};