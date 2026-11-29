CLASS /iwbep/cx_cp_remote DEFINITION PUBLIC INHERITING FROM /iwbep/cx_gateway CREATE PUBLIC.
  PUBLIC SECTION.
    DATA http_status_code TYPE i READ-ONLY.
    DATA http_error_body TYPE string READ-ONLY.
    METHODS constructor
      IMPORTING textid    LIKE textid OPTIONAL
                previous  LIKE previous OPTIONAL
                zrap_text TYPE string OPTIONAL
                http_status_code TYPE i OPTIONAL
                http_error_body TYPE string OPTIONAL.
ENDCLASS.

CLASS /iwbep/cx_cp_remote IMPLEMENTATION.
  METHOD constructor.
    super->constructor( textid = textid previous = previous zrap_text = zrap_text ).
    me->http_status_code = http_status_code.
    me->http_error_body = http_error_body.
  ENDMETHOD.
ENDCLASS.
