CLASS zrap_cl_http_destination DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_http_destination.
    "! Base URL of the destination.
    DATA url TYPE string READ-ONLY.
    "! Name of the configured destination (credentials), empty for create_by_url.
    DATA name TYPE string READ-ONLY.
    METHODS constructor IMPORTING url TYPE string name TYPE string OPTIONAL.
ENDCLASS.

CLASS zrap_cl_http_destination IMPLEMENTATION.
  METHOD constructor.
    me->url = url.
    me->name = name.
  ENDMETHOD.
ENDCLASS.
