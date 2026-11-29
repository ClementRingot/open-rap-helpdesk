CLASS zrap_cl_cp_request DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_request_read_list.
    INTERFACES /iwbep/if_cp_request_read.
    INTERFACES /iwbep/if_cp_request_create.
    INTERFACES /iwbep/if_cp_request_update.
    INTERFACES /iwbep/if_cp_request_delete.
    METHODS constructor IMPORTING handle TYPE string set TYPE string key TYPE string OPTIONAL method TYPE string.
  PRIVATE SECTION.
    DATA handle TYPE string.
    DATA set TYPE string.
    DATA key TYPE string.
    DATA method TYPE string.
    DATA top TYPE i VALUE -1.
    DATA skip TYPE i.
    DATA with_count TYPE abap_bool.
    DATA no_data TYPE abap_bool.
    DATA filter TYPE string.
    DATA select TYPE string.
    DATA orderby TYPE string.
    DATA payload TYPE string.
    DATA if_match TYPE string.
    METHODS send RETURNING VALUE(response) TYPE REF TO zrap_cl_cp_response RAISING /iwbep/cx_gateway.
    METHODS select_list IMPORTING properties TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path.
ENDCLASS.

CLASS zrap_cl_cp_request IMPLEMENTATION.
  METHOD constructor.
    me->handle = handle.
    me->set = set.
    me->key = key.
    me->method = method.
  ENDMETHOD.

  METHOD send.
    DATA json TYPE string.
    DATA count TYPE int8.
    zrap_eml=>odata_request(
      EXPORTING handle   = handle
                method   = method
                set      = set
                key      = key
                top      = top
                skip     = skip
                count    = with_count
                no_data  = no_data
                filter   = filter
                select   = select
                orderby  = orderby
                payload  = payload
                if_match = if_match
      IMPORTING json     = json
                total    = count ).
    response = NEW zrap_cl_cp_response( handle = handle set = set json = json count = count ).
  ENDMETHOD.

  METHOD select_list.
    CLEAR select.
    LOOP AT properties INTO DATA(property).
      select = COND #( WHEN select IS INITIAL THEN property ELSE |{ select },{ property }| ).
    ENDLOOP.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~set_top.
    top = iv_top.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~set_skip.
    skip = iv_skip.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~request_count.
    with_count = abap_true.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~request_no_business_data.
    no_data = abap_true.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~create_filter_factory.
    ro_filter_factory = NEW zrap_cl_cp_filter_factory( handle = handle set = set ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~set_filter.
    DATA node TYPE REF TO zrap_cl_cp_filter_node.
    node ?= io_filter_node.
    filter = node->expression.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~set_select_properties.
    select_list( it_select_property ).
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~set_orderby.
    CLEAR orderby.
    LOOP AT it_orderby_property INTO DATA(order).
      DATA(item) = COND string( WHEN order-descending = abap_true THEN |{ order-property_path } desc| ELSE order-property_path ).
      orderby = COND #( WHEN orderby IS INITIAL THEN item ELSE |{ orderby },{ item }| ).
    ENDLOOP.
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read_list~execute.
    ro_response = send( ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read~set_select_properties.
    select_list( it_select_property ).
    ro_request = me.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_read~execute.
    ro_response = send( ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_create~set_business_data.
    payload = zrap_eml=>odata_payload( handle = handle set = set source = is_business_data properties = it_provided_property ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_create~execute.
    ro_response = send( ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_update~set_business_data.
    payload = zrap_eml=>odata_payload( handle = handle set = set source = is_business_data properties = it_provided_property ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_update~set_if_match.
    if_match = iv_if_match.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_update~execute.
    ro_response = send( ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_delete~set_if_match.
    if_match = iv_if_match.
  ENDMETHOD.

  METHOD /iwbep/if_cp_request_delete~execute.
    send( ).
  ENDMETHOD.
ENDCLASS.
