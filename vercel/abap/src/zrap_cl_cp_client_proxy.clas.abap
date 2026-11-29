CLASS zrap_cl_cp_client_proxy DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_client_proxy.
    METHODS constructor
      IMPORTING version TYPE string
                client  TYPE REF TO if_web_http_client
                root    TYPE csequence
                csrf    TYPE abap_bool DEFAULT abap_true
      RAISING   /iwbep/cx_gateway.
  PRIVATE SECTION.
    DATA handle TYPE string.
ENDCLASS.

CLASS zrap_cl_cp_client_proxy IMPLEMENTATION.
  METHOD constructor.
    DATA http TYPE REF TO zrap_cl_http_client.
    IF client IS NOT BOUND.
      RAISE EXCEPTION TYPE /iwbep/cx_gateway EXPORTING zrap_text = |client proxy: no HTTP client|.
    ENDIF.
    http ?= client.
    handle = zrap_eml=>odata_open( version = version base = http->destination->url destination = http->destination->name root = |{ root }| csrf = csrf ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_client_proxy~create_resource_for_entity_set.
    ro_resource = NEW zrap_cl_cp_resource( handle = handle set = |{ iv_entity_set_name }| ).
  ENDMETHOD.
ENDCLASS.
