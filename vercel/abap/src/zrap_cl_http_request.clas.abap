CLASS zrap_cl_http_request DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_web_http_request.
    DATA path TYPE string READ-ONLY.
    DATA query TYPE string READ-ONLY.
    DATA headers TYPE zrap_if_http=>tt_header READ-ONLY.
    DATA form TYPE zrap_if_http=>tt_header READ-ONLY.
    DATA body TYPE string READ-ONLY.
    DATA binary TYPE xstring READ-ONLY.
ENDCLASS.

CLASS zrap_cl_http_request IMPLEMENTATION.
  METHOD if_web_http_request~set_uri_path.
    path = i_uri_path.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~get_uri_path.
    r_value = path.
  ENDMETHOD.

  METHOD if_web_http_request~set_query.
    me->query = query.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~set_header_field.
    DATA name TYPE string.
    name = to_lower( |{ i_name }| ).
    DELETE headers WHERE name = name.
    APPEND VALUE #( name = name value = |{ i_value }| ) TO headers.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~get_header_field.
    DATA name TYPE string.
    name = to_lower( |{ i_name }| ).
    READ TABLE headers INTO DATA(header) WITH KEY name = name.
    IF sy-subrc = 0.
      r_value = header-value.
    ENDIF.
  ENDMETHOD.

  METHOD if_web_http_request~set_header_fields.
    LOOP AT i_fields INTO DATA(field).
      if_web_http_request~set_header_field( i_name = field-name i_value = field-value ).
    ENDLOOP.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~get_header_fields.
    r_value = headers.
  ENDMETHOD.

  METHOD if_web_http_request~delete_header_field.
    DATA name TYPE string.
    name = to_lower( |{ i_name }| ).
    DELETE headers WHERE name = name.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~set_content_type.
    r_value = if_web_http_request~set_header_field( i_name = 'content-type' i_value = content_type ).
  ENDMETHOD.

  METHOD if_web_http_request~get_content_type.
    r_value = if_web_http_request~get_header_field( 'content-type' ).
  ENDMETHOD.

  METHOD if_web_http_request~set_text.
    body = i_text.
    CLEAR binary.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~get_text.
    r_value = body.
  ENDMETHOD.

  METHOD if_web_http_request~set_binary.
    binary = i_data.
    CLEAR body.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~get_binary.
    r_value = binary.
  ENDMETHOD.

  METHOD if_web_http_request~set_form_field.
    APPEND VALUE #( name = |{ i_name }| value = |{ i_value }| ) TO form.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~set_form_fields.
    LOOP AT i_fields INTO DATA(field).
      if_web_http_request~set_form_field( i_name = field-name i_value = field-value ).
    ENDLOOP.
    r_value = me.
  ENDMETHOD.

  METHOD if_web_http_request~set_authorization_basic.
    DATA token TYPE string.
    token = zrap_eml=>base64_encode( |{ i_username }:{ i_password }| ).
    r_value = if_web_http_request~set_header_field( i_name = 'authorization' i_value = |Basic { token }| ).
  ENDMETHOD.

  METHOD if_web_http_request~set_authorization_bearer.
    r_value = if_web_http_request~set_header_field( i_name = 'authorization' i_value = |Bearer { i_bearer }| ).
  ENDMETHOD.
ENDCLASS.
