function $t_aWZfYWJhcF9iZWh2LmludGYubWpz_0() { return new abap.types.Structure({
"on": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"off": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"})}, undefined, undefined, {}, {}); }
function $t_aWZfYWJhcF9iZWh2LmludGYubWpz_1() { return new abap.types.Structure({
"allowed": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"unauthorized": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"})}, undefined, undefined, {}, {}); }
function $t_aWZfYWJhcF9iZWh2LmludGYubWpz_4() { return new abap.types.Structure({
"o": new abap.types.Structure({
"enabled": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"disabled": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"})}, undefined, undefined, {}, {}),
"f": new abap.types.Structure({
"unrestricted": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"read_only": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"mandatory": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"mandatory_and_read_only": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"}),
"all": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"})}, undefined, undefined, {}, {})}, undefined, undefined, {}, {}); }
function $t_aWZfYWJhcF9iZWh2LmludGYubWpz_5() { return new abap.types.Structure({
"unspecific": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"unauthorized": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"not_found": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"locked": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"conflict": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"readonly": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"disabled": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"}),
"dependency": new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"})}, undefined, undefined, {}, {}); }
class if_abap_behv {
  static INTERNAL_TYPE = 'INTF';
  static INTERNAL_NAME = 'IF_ABAP_BEHV';
  static ATTRIBUTES = {"MK": {"type": () => {return $t_aWZfYWJhcF9iZWh2LmludGYubWpz_0();}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "AUTH": {"type": () => {return $t_aWZfYWJhcF9iZWh2LmludGYubWpz_1();}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "FC": {"type": () => {return $t_aWZfYWJhcF9iZWh2LmludGYubWpz_4();}, "visibility": "U", "is_constant": "X", "is_class": "X"},
  "CAUSE": {"type": () => {return $t_aWZfYWJhcF9iZWh2LmludGYubWpz_5();}, "visibility": "U", "is_constant": "X", "is_class": "X"}};
  static METHODS = {};
}
abap.Classes['IF_ABAP_BEHV'] = if_abap_behv;
if_abap_behv.if_abap_behv$mk = $t_aWZfYWJhcF9iZWh2LmludGYubWpz_0();
if_abap_behv.if_abap_behv$mk.get().on.set('01');
if_abap_behv.if_abap_behv$mk.get().off.set('00');
if_abap_behv.if_abap_behv$auth = $t_aWZfYWJhcF9iZWh2LmludGYubWpz_1();
if_abap_behv.if_abap_behv$auth.get().allowed.set('00');
if_abap_behv.if_abap_behv$auth.get().unauthorized.set('01');
if_abap_behv.if_abap_behv$fc = $t_aWZfYWJhcF9iZWh2LmludGYubWpz_4();
if_abap_behv.if_abap_behv$fc.get().o.get().enabled.set('00');
if_abap_behv.if_abap_behv$fc.get().o.get().disabled.set('01');
if_abap_behv.if_abap_behv$fc.get().f.get().unrestricted.set('00');
if_abap_behv.if_abap_behv$fc.get().f.get().read_only.set('01');
if_abap_behv.if_abap_behv$fc.get().f.get().mandatory.set('02');
if_abap_behv.if_abap_behv$fc.get().f.get().mandatory_and_read_only.set('03');
if_abap_behv.if_abap_behv$fc.get().f.get().all.set('04');
if_abap_behv.if_abap_behv$cause = $t_aWZfYWJhcF9iZWh2LmludGYubWpz_5();
if_abap_behv.if_abap_behv$cause.get().unspecific.set('00');
if_abap_behv.if_abap_behv$cause.get().unauthorized.set('01');
if_abap_behv.if_abap_behv$cause.get().not_found.set('02');
if_abap_behv.if_abap_behv$cause.get().locked.set('03');
if_abap_behv.if_abap_behv$cause.get().conflict.set('04');
if_abap_behv.if_abap_behv$cause.get().readonly.set('05');
if_abap_behv.if_abap_behv$cause.get().disabled.set('06');
if_abap_behv.if_abap_behv$cause.get().dependency.set('07');
if_abap_behv.t_xflag = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_XFLAG"});
if_abap_behv.t_fail_cause = new abap.types.Hex({qualifiedName: "IF_ABAP_BEHV=>T_FAIL_CAUSE"});
export {if_abap_behv};