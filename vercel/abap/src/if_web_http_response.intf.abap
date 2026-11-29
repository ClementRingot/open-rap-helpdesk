INTERFACE if_web_http_response PUBLIC.
  TYPES: BEGIN OF http_status,
           code   TYPE i,
           reason TYPE string,
         END OF http_status.
  METHODS get_status RETURNING VALUE(r_value) TYPE http_status.
  METHODS get_text RETURNING VALUE(r_value) TYPE string RAISING cx_web_message_error.
  METHODS get_binary RETURNING VALUE(r_value) TYPE xstring RAISING cx_web_message_error.
  METHODS get_header_field IMPORTING i_name TYPE csequence RETURNING VALUE(r_value) TYPE string.
  METHODS get_header_fields RETURNING VALUE(r_value) TYPE if_web_http_request=>name_value_pairs.
  METHODS get_content_type RETURNING VALUE(r_value) TYPE string.
ENDINTERFACE.
