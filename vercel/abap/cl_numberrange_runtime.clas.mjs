const {cx_root} = await import("./cx_root.clas.mjs");
class cl_numberrange_runtime {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_NUMBERRANGE_RUNTIME';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"NUMBER_GET": {"visibility": "U", "is_class": "X", "exceptions": ["CX_NR_OBJECT_NOT_FOUND", "CX_NUMBER_RANGES"], "parameters": {"NR_RANGE_NR": {"type": () => {return new abap.types.Character(2, {"qualifiedName":"cl_numberrange_runtime=>nr_interval"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "OBJECT": {"type": () => {return new abap.types.Character(10, {"qualifiedName":"cl_numberrange_runtime=>nr_object"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "QUANTITY": {"type": () => {return new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});}, "is_optional": "X", "parm_kind": "I", "type_name": "IntegerType"}, "SUBOBJECT": {"type": () => {return new abap.types.Character(20, {"qualifiedName":"cl_numberrange_runtime=>nr_subobject"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "TOYEAR": {"type": () => {return new abap.types.Numc({length: 4, qualifiedName: "cl_numberrange_runtime=>nr_toyear"});}, "is_optional": "X", "parm_kind": "I", "type_name": "NumericType"}, "IGNORE_BUFFER": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "NUMBER": {"type": () => {return new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"});}, "is_optional": " ", "parm_kind": "E", "type_name": "NumericType"}, "RETURNCODE": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"cl_numberrange_runtime=>nr_returncode"});}, "is_optional": " ", "parm_kind": "E", "type_name": "CharacterType"}, "RETURNED_QUANTITY": {"type": () => {return new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});}, "is_optional": " ", "parm_kind": "E", "type_name": "IntegerType"}}},
  "NUMBER_CHECK": {"visibility": "U", "is_class": "X", "exceptions": ["CX_NR_OBJECT_NOT_FOUND", "CX_NUMBER_RANGES"], "parameters": {"NR_RANGE_NR": {"type": () => {return new abap.types.Character(2, {"qualifiedName":"cl_numberrange_runtime=>nr_interval"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "OBJECT": {"type": () => {return new abap.types.Character(10, {"qualifiedName":"cl_numberrange_runtime=>nr_object"});}, "is_optional": " ", "parm_kind": "I", "type_name": "CharacterType"}, "NUMBER": {"type": () => {return new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"});}, "is_optional": " ", "parm_kind": "I", "type_name": "NumericType"}, "SUBOBJECT": {"type": () => {return new abap.types.Character(20, {"qualifiedName":"cl_numberrange_runtime=>nr_subobject"});}, "is_optional": "X", "parm_kind": "I", "type_name": "CharacterType"}, "TOYEAR": {"type": () => {return new abap.types.Numc({length: 4, qualifiedName: "cl_numberrange_runtime=>nr_toyear"});}, "is_optional": "X", "parm_kind": "I", "type_name": "NumericType"}, "RETURNCODE": {"type": () => {return new abap.types.Character(1, {"qualifiedName":"cl_numberrange_runtime=>nr_returncode"});}, "is_optional": " ", "parm_kind": "E", "type_name": "CharacterType"}}}};
  constructor() {
    this.me = new abap.types.ABAPObject();
    this.me.set(this);
    this.INTERNAL_ID = abap.internalIdCounter++;
    this.FRIENDS_ACCESS_INSTANCE = {
    };
  }
  async constructor_(INPUT) {
    if (super.constructor_) { await super.constructor_(INPUT); }
    return this;
  }
  async number_get(INPUT) {
    return cl_numberrange_runtime.number_get(INPUT);
  }
  static async number_get(INPUT) {
    let nr_range_nr = INPUT?.nr_range_nr;
    if (nr_range_nr?.getQualifiedName === undefined || nr_range_nr.getQualifiedName() !== "CL_NUMBERRANGE_RUNTIME=>NR_INTERVAL") { nr_range_nr = undefined; }
    if (nr_range_nr === undefined) { nr_range_nr = new abap.types.Character(2, {"qualifiedName":"cl_numberrange_runtime=>nr_interval"}).set(INPUT.nr_range_nr); }
    let object = INPUT?.object;
    if (object?.getQualifiedName === undefined || object.getQualifiedName() !== "CL_NUMBERRANGE_RUNTIME=>NR_OBJECT") { object = undefined; }
    if (object === undefined) { object = new abap.types.Character(10, {"qualifiedName":"cl_numberrange_runtime=>nr_object"}).set(INPUT.object); }
    let quantity = new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});
    if (INPUT && INPUT.quantity) {quantity.set(INPUT.quantity);}
    if (INPUT === undefined || INPUT.quantity === undefined) {quantity = abap.IntegerFactory.get(1);}
    let subobject = new abap.types.Character(20, {"qualifiedName":"cl_numberrange_runtime=>nr_subobject"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let toyear = new abap.types.Numc({length: 4, qualifiedName: "cl_numberrange_runtime=>nr_toyear"});
    if (INPUT && INPUT.toyear) {toyear.set(INPUT.toyear);}
    let ignore_buffer = new abap.types.Character(1, {"qualifiedName":"ABAP_BOOL","ddicName":"ABAP_BOOL"});
    if (INPUT && INPUT.ignore_buffer) {ignore_buffer.set(INPUT.ignore_buffer);}
    let number = INPUT?.number || new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"});
    let returncode = INPUT?.returncode || new abap.types.Character(1, {"qualifiedName":"cl_numberrange_runtime=>nr_returncode"});
    let returned_quantity = INPUT?.returned_quantity || new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});
    let text = new abap.types.String({qualifiedName: "STRING"});
    await abap.Classes['ZRAP_EML'].number_get({object: new abap.types.String().set(`${abap.templateFormatting(object)}`), subobject: new abap.types.String().set(`${abap.templateFormatting(subobject)}`), interval: new abap.types.String().set(`${abap.templateFormatting(nr_range_nr)}`), toyear: new abap.types.String().set(`${abap.templateFormatting(toyear)}`), quantity: quantity, number: text, returncode: returncode, returned: returned_quantity});
    number.set(text);
  }
  async number_check(INPUT) {
    return cl_numberrange_runtime.number_check(INPUT);
  }
  static async number_check(INPUT) {
    let nr_range_nr = INPUT?.nr_range_nr;
    if (nr_range_nr?.getQualifiedName === undefined || nr_range_nr.getQualifiedName() !== "CL_NUMBERRANGE_RUNTIME=>NR_INTERVAL") { nr_range_nr = undefined; }
    if (nr_range_nr === undefined) { nr_range_nr = new abap.types.Character(2, {"qualifiedName":"cl_numberrange_runtime=>nr_interval"}).set(INPUT.nr_range_nr); }
    let object = INPUT?.object;
    if (object?.getQualifiedName === undefined || object.getQualifiedName() !== "CL_NUMBERRANGE_RUNTIME=>NR_OBJECT") { object = undefined; }
    if (object === undefined) { object = new abap.types.Character(10, {"qualifiedName":"cl_numberrange_runtime=>nr_object"}).set(INPUT.object); }
    let number = INPUT?.number;
    if (number?.getQualifiedName === undefined || number.getQualifiedName() !== "CL_NUMBERRANGE_RUNTIME=>NR_NUMBER") { number = undefined; }
    if (number === undefined) { number = new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"}).set(INPUT.number); }
    let subobject = new abap.types.Character(20, {"qualifiedName":"cl_numberrange_runtime=>nr_subobject"});
    if (INPUT && INPUT.subobject) {subobject.set(INPUT.subobject);}
    let toyear = new abap.types.Numc({length: 4, qualifiedName: "cl_numberrange_runtime=>nr_toyear"});
    if (INPUT && INPUT.toyear) {toyear.set(INPUT.toyear);}
    let returncode = INPUT?.returncode || new abap.types.Character(1, {"qualifiedName":"cl_numberrange_runtime=>nr_returncode"});
    await abap.Classes['ZRAP_EML'].number_check({object: new abap.types.String().set(`${abap.templateFormatting(object)}`), subobject: new abap.types.String().set(`${abap.templateFormatting(subobject)}`), interval: new abap.types.String().set(`${abap.templateFormatting(nr_range_nr)}`), toyear: new abap.types.String().set(`${abap.templateFormatting(toyear)}`), number: new abap.types.String().set(`${abap.templateFormatting(number)}`), returncode: returncode});
  }
}
abap.Classes['CL_NUMBERRANGE_RUNTIME'] = cl_numberrange_runtime;
cl_numberrange_runtime.nr_number = new abap.types.Numc({length: 20, qualifiedName: "cl_numberrange_runtime=>nr_number"});
cl_numberrange_runtime.nr_interval = new abap.types.Character(2, {"qualifiedName":"cl_numberrange_runtime=>nr_interval"});
cl_numberrange_runtime.nr_object = new abap.types.Character(10, {"qualifiedName":"cl_numberrange_runtime=>nr_object"});
cl_numberrange_runtime.nr_subobject = new abap.types.Character(20, {"qualifiedName":"cl_numberrange_runtime=>nr_subobject"});
cl_numberrange_runtime.nr_toyear = new abap.types.Numc({length: 4, qualifiedName: "cl_numberrange_runtime=>nr_toyear"});
cl_numberrange_runtime.nr_returncode = new abap.types.Character(1, {"qualifiedName":"cl_numberrange_runtime=>nr_returncode"});
cl_numberrange_runtime.nr_quantity = new abap.types.Integer({qualifiedName: "CL_NUMBERRANGE_RUNTIME=>NR_QUANTITY"});
export {cl_numberrange_runtime};