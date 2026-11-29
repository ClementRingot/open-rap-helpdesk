INTERFACE zrap_if_http PUBLIC.
  TYPES: BEGIN OF ty_header,
           name  TYPE string,
           value TYPE string,
         END OF ty_header,
         tt_header TYPE STANDARD TABLE OF ty_header WITH EMPTY KEY.
ENDINTERFACE.
