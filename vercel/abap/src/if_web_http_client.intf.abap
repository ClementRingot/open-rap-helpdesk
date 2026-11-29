INTERFACE if_web_http_client PUBLIC.
  TYPES method TYPE string.
  CONSTANTS get TYPE method VALUE 'GET'.
  CONSTANTS post TYPE method VALUE 'POST'.
  CONSTANTS put TYPE method VALUE 'PUT'.
  CONSTANTS patch TYPE method VALUE 'PATCH'.
  CONSTANTS delete TYPE method VALUE 'DELETE'.
  CONSTANTS head TYPE method VALUE 'HEAD'.
  CONSTANTS options TYPE method VALUE 'OPTIONS'.
  METHODS get_http_request RETURNING VALUE(r_request) TYPE REF TO if_web_http_request.
  METHODS execute
    IMPORTING i_method          TYPE method DEFAULT 'GET'
              i_timeout         TYPE i DEFAULT 0
    PREFERRED PARAMETER i_method
    RETURNING VALUE(r_response) TYPE REF TO if_web_http_response
    RAISING   cx_web_http_client_error.
  METHODS close RAISING cx_web_http_client_error.
ENDINTERFACE.
