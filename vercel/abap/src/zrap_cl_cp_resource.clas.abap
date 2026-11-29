CLASS zrap_cl_cp_resource DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_resource_entity_set.
    INTERFACES /iwbep/if_cp_resource_entity.
    METHODS constructor IMPORTING handle TYPE string set TYPE string key TYPE string OPTIONAL.
  PRIVATE SECTION.
    DATA handle TYPE string.
    DATA set TYPE string.
    DATA key TYPE string.
ENDCLASS.

CLASS zrap_cl_cp_resource IMPLEMENTATION.
  METHOD constructor.
    me->handle = handle.
    me->set = set.
    me->key = key.
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity_set~create_request_for_read.
    ro_request = NEW zrap_cl_cp_request( handle = handle set = set method = 'READ_LIST' ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity_set~create_request_for_create.
    ro_request = NEW zrap_cl_cp_request( handle = handle set = set method = 'POST' ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity_set~navigate_with_key.
    ro_resource = NEW zrap_cl_cp_resource( handle = handle set = set key = zrap_eml=>odata_key( handle = handle set = set source = is_key_values ) ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity~create_request_for_read.
    ro_request = NEW zrap_cl_cp_request( handle = handle set = set key = key method = 'GET' ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity~create_request_for_update.
    ro_request = NEW zrap_cl_cp_request( handle = handle set = set key = key method = to_upper( |{ iv_update_semantic }| ) ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_resource_entity~create_request_for_delete.
    ro_request = NEW zrap_cl_cp_request( handle = handle set = set key = key method = 'DELETE' ).
  ENDMETHOD.
ENDCLASS.
