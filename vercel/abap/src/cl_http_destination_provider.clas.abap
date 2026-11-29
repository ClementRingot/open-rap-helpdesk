CLASS cl_http_destination_provider DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    CLASS-METHODS create_by_url
      IMPORTING i_url                     TYPE csequence
      RETURNING VALUE(r_http_destination) TYPE REF TO if_http_destination
      RAISING   cx_http_dest_provider_error.
    CLASS-METHODS create_by_comm_arrangement
      IMPORTING comm_scenario             TYPE csequence
                comm_system_id            TYPE csequence OPTIONAL
                service_id                TYPE csequence OPTIONAL
      RETURNING VALUE(r_http_destination) TYPE REF TO if_http_destination
      RAISING   cx_http_dest_provider_error.
    CLASS-METHODS create_by_cloud_destination
      IMPORTING i_name                    TYPE csequence
                i_service_instance_name   TYPE csequence OPTIONAL
                i_authn_mode              TYPE any OPTIONAL
      RETURNING VALUE(r_http_destination) TYPE REF TO if_http_destination
      RAISING   cx_http_dest_provider_error.
ENDCLASS.

CLASS cl_http_destination_provider IMPLEMENTATION.
  METHOD create_by_url.
    IF i_url IS INITIAL.
      RAISE EXCEPTION TYPE cx_http_dest_provider_error EXPORTING zrap_text = |create_by_url: no URL|.
    ENDIF.
    r_http_destination = NEW zrap_cl_http_destination( url = |{ i_url }| ).
  ENDMETHOD.

  METHOD create_by_comm_arrangement.
    DATA name TYPE string.
    name = |{ comm_scenario }|.
    IF service_id IS NOT INITIAL.
      name = |{ name }.{ service_id }|.
    ENDIF.
    r_http_destination = NEW zrap_cl_http_destination( url = zrap_eml=>destination( name ) name = name ).
  ENDMETHOD.

  METHOD create_by_cloud_destination.
    DATA name TYPE string.
    name = |{ i_name }|.
    r_http_destination = NEW zrap_cl_http_destination( url = zrap_eml=>destination( name ) name = name ).
  ENDMETHOD.
ENDCLASS.
