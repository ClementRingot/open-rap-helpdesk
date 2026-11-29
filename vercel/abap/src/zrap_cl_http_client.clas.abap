CLASS zrap_cl_http_client DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_web_http_client.
    DATA destination TYPE REF TO zrap_cl_http_destination READ-ONLY.
    METHODS constructor IMPORTING destination TYPE REF TO zrap_cl_http_destination.
  PRIVATE SECTION.
    DATA request TYPE REF TO zrap_cl_http_request.
ENDCLASS.

CLASS zrap_cl_http_client IMPLEMENTATION.
  METHOD constructor.
    me->destination = destination.
    request = NEW #( ).
  ENDMETHOD.

  METHOD if_web_http_client~get_http_request.
    r_request = request.
  ENDMETHOD.

  METHOD if_web_http_client~execute.
    DATA status TYPE i.
    DATA reason TYPE string.
    DATA headers TYPE zrap_if_http=>tt_header.
    DATA body TYPE string.
    DATA binary TYPE xstring.
    zrap_eml=>http_execute(
      EXPORTING method           = i_method
                base             = destination->url
                path             = request->path
                query            = request->query
                destination      = destination->name
                headers          = request->headers
                form             = request->form
                body             = request->body
                binary           = request->binary
                timeout          = i_timeout
      IMPORTING status           = status
                reason           = reason
                response_headers = headers
                response_body    = body
                response_binary  = binary ).
    r_response = NEW zrap_cl_http_response( status = status reason = reason headers = headers body = body binary = binary ).
  ENDMETHOD.

  METHOD if_web_http_client~close.
  ENDMETHOD.
ENDCLASS.
