CLASS cl_web_odata_client_factory DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    TYPES ty_service_definition_name TYPE c LENGTH 40.
    CLASS-METHODS create_v2_remote_proxy
      IMPORTING iv_service_definition_name TYPE ty_service_definition_name OPTIONAL
                io_http_client             TYPE REF TO if_web_http_client
                iv_relative_service_root   TYPE csequence
                iv_do_fetch_csrf_token     TYPE abap_bool DEFAULT abap_true
      RETURNING VALUE(ro_client_proxy)     TYPE REF TO /iwbep/if_cp_client_proxy
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS create_v4_remote_proxy
      IMPORTING iv_service_definition_name TYPE ty_service_definition_name OPTIONAL
                io_http_client             TYPE REF TO if_web_http_client
                iv_relative_service_root   TYPE csequence
                iv_do_fetch_csrf_token     TYPE abap_bool DEFAULT abap_true
      RETURNING VALUE(ro_client_proxy)     TYPE REF TO /iwbep/if_cp_client_proxy
      RAISING   /iwbep/cx_gateway.
ENDCLASS.

CLASS cl_web_odata_client_factory IMPLEMENTATION.
  METHOD create_v2_remote_proxy.
    ro_client_proxy = NEW zrap_cl_cp_client_proxy( version = '2' client = io_http_client root = iv_relative_service_root csrf = iv_do_fetch_csrf_token ).
  ENDMETHOD.

  METHOD create_v4_remote_proxy.
    ro_client_proxy = NEW zrap_cl_cp_client_proxy( version = '4' client = io_http_client root = iv_relative_service_root csrf = iv_do_fetch_csrf_token ).
  ENDMETHOD.
ENDCLASS.
