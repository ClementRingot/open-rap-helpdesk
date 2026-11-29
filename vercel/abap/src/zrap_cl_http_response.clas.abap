CLASS zrap_cl_http_response DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_web_http_response.
    METHODS constructor
      IMPORTING status  TYPE i
                reason  TYPE string
                headers TYPE zrap_if_http=>tt_header
                body    TYPE string
                binary  TYPE xstring.
  PRIVATE SECTION.
    DATA status TYPE i.
    DATA reason TYPE string.
    DATA headers TYPE zrap_if_http=>tt_header.
    DATA body TYPE string.
    DATA binary TYPE xstring.
ENDCLASS.

CLASS zrap_cl_http_response IMPLEMENTATION.
  METHOD constructor.
    me->status = status.
    me->reason = reason.
    me->headers = headers.
    me->body = body.
    me->binary = binary.
  ENDMETHOD.

  METHOD if_web_http_response~get_status.
    r_value-code = status.
    r_value-reason = reason.
  ENDMETHOD.

  METHOD if_web_http_response~get_text.
    r_value = body.
  ENDMETHOD.

  METHOD if_web_http_response~get_binary.
    r_value = binary.
  ENDMETHOD.

  METHOD if_web_http_response~get_header_field.
    DATA name TYPE string.
    name = to_lower( |{ i_name }| ).
    READ TABLE headers INTO DATA(header) WITH KEY name = name.
    IF sy-subrc = 0.
      r_value = header-value.
    ENDIF.
  ENDMETHOD.

  METHOD if_web_http_response~get_header_fields.
    r_value = headers.
  ENDMETHOD.

  METHOD if_web_http_response~get_content_type.
    r_value = if_web_http_response~get_header_field( 'content-type' ).
  ENDMETHOD.
ENDCLASS.
