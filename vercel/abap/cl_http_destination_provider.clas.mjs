const {cx_root} = await import("./cx_root.clas.mjs");
class cl_http_destination_provider {
  static STATIC_SUPER = undefined;
  static INTERNAL_TYPE = 'CLAS';
  static INTERNAL_NAME = 'CL_HTTP_DESTINATION_PROVIDER';
  static IMPLEMENTED_INTERFACES = [];
  static ATTRIBUTES = {};
  static METHODS = {"CREATE_BY_URL": {"visibility": "U", "is_class": "X", "exceptions": ["CX_HTTP_DEST_PROVIDER_ERROR"], "parameters": {"R_HTTP_DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "I_URL": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "CREATE_BY_COMM_ARRANGEMENT": {"visibility": "U", "is_class": "X", "exceptions": ["CX_HTTP_DEST_PROVIDER_ERROR"], "parameters": {"R_HTTP_DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "COMM_SCENARIO": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "COMM_SYSTEM_ID": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "CSequenceType"}, "SERVICE_ID": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "CSequenceType"}}},
  "CREATE_BY_CLOUD_DESTINATION": {"visibility": "U", "is_class": "X", "exceptions": ["CX_HTTP_DEST_PROVIDER_ERROR"], "parameters": {"R_HTTP_DESTINATION": {"type": () => {return new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});}, "is_optional": " ", "parm_kind": "R", "type_name": "ObjectReferenceType"}, "I_NAME": {"type": () => {return new abap.types.Character();}, "is_optional": " ", "parm_kind": "I", "type_name": "CSequenceType"}, "I_SERVICE_INSTANCE_NAME": {"type": () => {return new abap.types.Character();}, "is_optional": "X", "parm_kind": "I", "type_name": "CSequenceType"}, "I_AUTHN_MODE": {"type": () => {return new abap.types.Character(4);}, "is_optional": "X", "parm_kind": "I", "type_name": "AnyType"}}}};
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
  async create_by_url(INPUT) {
    return cl_http_destination_provider.create_by_url(INPUT);
  }
  static async create_by_url(INPUT) {
    let r_http_destination = new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});
    let i_url = INPUT?.i_url;
    if (abap.compare.initial(i_url)) {
      const unique1 = await (new abap.Classes['CX_HTTP_DEST_PROVIDER_ERROR']()).constructor_({zrap_text: new abap.types.String().set(`create_by_url: no URL`)});
      unique1.EXTRA_CX = {"INTERNAL_FILENAME": "cl_http_destination_provider.clas.abap","INTERNAL_LINE": 24};
      throw unique1;
    }
    r_http_destination.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"}).set(await (new abap.Classes['ZRAP_CL_HTTP_DESTINATION']()).constructor_({url: new abap.types.String().set(`${abap.templateFormatting(i_url)}`)}))));
    return r_http_destination;
  }
  async create_by_comm_arrangement(INPUT) {
    return cl_http_destination_provider.create_by_comm_arrangement(INPUT);
  }
  static async create_by_comm_arrangement(INPUT) {
    let r_http_destination = new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});
    let comm_scenario = INPUT?.comm_scenario;
    let comm_system_id = INPUT?.comm_system_id || new abap.types.Character();
    let service_id = INPUT?.service_id || new abap.types.Character();
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(new abap.types.String().set(`${abap.templateFormatting(comm_scenario)}`));
    if (abap.compare.initial(service_id) === false) {
      name.set(new abap.types.String().set(`${abap.templateFormatting(name)}.${abap.templateFormatting(service_id)}`));
    }
    r_http_destination.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"}).set(await (new abap.Classes['ZRAP_CL_HTTP_DESTINATION']()).constructor_({url: (await abap.Classes['ZRAP_EML'].destination({name: name, url: 1})), name: name}))));
    return r_http_destination;
  }
  async create_by_cloud_destination(INPUT) {
    return cl_http_destination_provider.create_by_cloud_destination(INPUT);
  }
  static async create_by_cloud_destination(INPUT) {
    let r_http_destination = new abap.types.ABAPObject({qualifiedName: "IF_HTTP_DESTINATION", RTTIName: "\\INTERFACE=IF_HTTP_DESTINATION"});
    let i_name = INPUT?.i_name;
    let i_service_instance_name = INPUT?.i_service_instance_name || new abap.types.Character();
    let i_authn_mode = INPUT?.i_authn_mode || new abap.types.Character(4);
    let name = new abap.types.String({qualifiedName: "STRING"});
    name.set(new abap.types.String().set(`${abap.templateFormatting(i_name)}`));
    r_http_destination.set((new abap.types.ABAPObject({qualifiedName: "ZRAP_CL_HTTP_DESTINATION", RTTIName: "\\CLASS=ZRAP_CL_HTTP_DESTINATION"}).set(await (new abap.Classes['ZRAP_CL_HTTP_DESTINATION']()).constructor_({url: (await abap.Classes['ZRAP_EML'].destination({name: name, url: 1})), name: name}))));
    return r_http_destination;
  }
}
abap.Classes['CL_HTTP_DESTINATION_PROVIDER'] = cl_http_destination_provider;
export {cl_http_destination_provider};