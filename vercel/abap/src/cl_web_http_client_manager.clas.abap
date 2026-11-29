CLASS cl_web_http_client_manager DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    CLASS-METHODS create_by_http_destination
      IMPORTING i_destination   TYPE REF TO if_http_destination
      RETURNING VALUE(r_client) TYPE REF TO if_web_http_client
      RAISING   cx_web_http_client_error.
ENDCLASS.

CLASS cl_web_http_client_manager IMPLEMENTATION.
  METHOD create_by_http_destination.
    DATA destination TYPE REF TO zrap_cl_http_destination.
    IF i_destination IS NOT BOUND.
      RAISE EXCEPTION TYPE cx_web_http_client_error EXPORTING zrap_text = |create_by_http_destination: no destination|.
    ENDIF.
    destination ?= i_destination.
    r_client = NEW zrap_cl_http_client( destination ).
  ENDMETHOD.
ENDCLASS.
