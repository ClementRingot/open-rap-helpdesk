CLASS zrap_cl_cp_response DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_response_read_lst.
    INTERFACES /iwbep/if_cp_response_read.
    INTERFACES /iwbep/if_cp_response_create.
    INTERFACES /iwbep/if_cp_response_update.
    METHODS constructor IMPORTING handle TYPE string set TYPE string json TYPE string count TYPE int8 OPTIONAL.
  PRIVATE SECTION.
    DATA handle TYPE string.
    DATA set TYPE string.
    DATA json TYPE string.
    DATA count TYPE int8.
ENDCLASS.

CLASS zrap_cl_cp_response IMPLEMENTATION.
  METHOD constructor.
    me->handle = handle.
    me->set = set.
    me->json = json.
    me->count = count.
  ENDMETHOD.

  METHOD /iwbep/if_cp_response_read_lst~get_business_data.
    zrap_eml=>odata_fill( EXPORTING handle = handle set = set json = json CHANGING target = et_business_data ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_response_read_lst~get_count.
    rv_count = count.
  ENDMETHOD.

  METHOD /iwbep/if_cp_response_read~get_business_data.
    zrap_eml=>odata_fill( EXPORTING handle = handle set = set json = json CHANGING target = es_business_data ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_response_create~get_business_data.
    zrap_eml=>odata_fill( EXPORTING handle = handle set = set json = json CHANGING target = es_business_data ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_response_update~get_business_data.
    zrap_eml=>odata_fill( EXPORTING handle = handle set = set json = json CHANGING target = es_business_data ).
  ENDMETHOD.
ENDCLASS.
