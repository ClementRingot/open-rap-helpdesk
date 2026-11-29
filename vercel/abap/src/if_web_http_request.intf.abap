INTERFACE if_web_http_request PUBLIC.
  TYPES: BEGIN OF name_value_pair,
           name  TYPE string,
           value TYPE string,
         END OF name_value_pair,
         name_value_pairs TYPE STANDARD TABLE OF name_value_pair WITH DEFAULT KEY.
  METHODS set_uri_path IMPORTING i_uri_path TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_uri_path RETURNING VALUE(r_value) TYPE string.
  METHODS set_query IMPORTING query TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS set_header_field IMPORTING i_name TYPE csequence i_value TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_header_field IMPORTING i_name TYPE csequence RETURNING VALUE(r_value) TYPE string.
  METHODS set_header_fields IMPORTING i_fields TYPE name_value_pairs RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_header_fields RETURNING VALUE(r_value) TYPE name_value_pairs.
  METHODS delete_header_field IMPORTING i_name TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS set_content_type IMPORTING content_type TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_content_type RETURNING VALUE(r_value) TYPE string.
  METHODS set_text IMPORTING i_text TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_text RETURNING VALUE(r_value) TYPE string.
  METHODS set_binary IMPORTING i_data TYPE xsequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS get_binary RETURNING VALUE(r_value) TYPE xstring.
  METHODS set_form_field IMPORTING i_name TYPE csequence i_value TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS set_form_fields IMPORTING i_fields TYPE name_value_pairs RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS set_authorization_basic IMPORTING i_username TYPE csequence i_password TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
  METHODS set_authorization_bearer IMPORTING i_bearer TYPE csequence RETURNING VALUE(r_value) TYPE REF TO if_web_http_request.
ENDINTERFACE.
