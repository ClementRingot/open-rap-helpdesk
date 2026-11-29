CLASS cx_web_http_client_error DEFINITION PUBLIC INHERITING FROM cx_static_check CREATE PUBLIC.
  PUBLIC SECTION.
    DATA zrap_text TYPE string READ-ONLY.
    METHODS constructor
      IMPORTING textid    LIKE textid OPTIONAL
                previous  LIKE previous OPTIONAL
                zrap_text TYPE string OPTIONAL.
ENDCLASS.

CLASS cx_web_http_client_error IMPLEMENTATION.
  METHOD constructor.
    super->constructor( textid = textid previous = previous ).
    me->zrap_text = zrap_text.
  ENDMETHOD.
ENDCLASS.
