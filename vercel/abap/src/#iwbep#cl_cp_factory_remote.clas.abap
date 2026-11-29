CLASS /iwbep/cl_cp_factory_remote DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    CLASS-METHODS create_v2_remote_proxy
      IMPORTING is_proxy_model_key       TYPE /iwbep/if_cp_registry_types=>ty_s_proxy_model_key OPTIONAL
                io_http_client           TYPE REF TO if_web_http_client
                iv_relative_service_root TYPE csequence
                iv_do_fetch_csrf_token   TYPE abap_bool DEFAULT abap_true
      RETURNING VALUE(ro_client_proxy)   TYPE REF TO /iwbep/if_cp_client_proxy
      RAISING   /iwbep/cx_gateway.
    CLASS-METHODS create_v4_remote_proxy
      IMPORTING is_proxy_model_key       TYPE /iwbep/if_cp_registry_types=>ty_s_proxy_model_key OPTIONAL
                io_http_client           TYPE REF TO if_web_http_client
                iv_relative_service_root TYPE csequence
                iv_do_fetch_csrf_token   TYPE abap_bool DEFAULT abap_true
      RETURNING VALUE(ro_client_proxy)   TYPE REF TO /iwbep/if_cp_client_proxy
      RAISING   /iwbep/cx_gateway.
ENDCLASS.

CLASS /iwbep/cl_cp_factory_remote IMPLEMENTATION.
  METHOD create_v2_remote_proxy.
    ro_client_proxy = NEW zrap_cl_cp_client_proxy( version = '2' client = io_http_client root = iv_relative_service_root csrf = iv_do_fetch_csrf_token ).
  ENDMETHOD.

  METHOD create_v4_remote_proxy.
    ro_client_proxy = NEW zrap_cl_cp_client_proxy( version = '4' client = io_http_client root = iv_relative_service_root csrf = iv_do_fetch_csrf_token ).
  ENDMETHOD.
ENDCLASS.
