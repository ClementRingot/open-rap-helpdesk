CLASS cl_abap_context_info DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    CLASS-METHODS get_system_date RETURNING VALUE(rv_date) TYPE d.
    CLASS-METHODS get_system_time RETURNING VALUE(rv_time) TYPE t.
    CLASS-METHODS get_user_technical_name RETURNING VALUE(rv_name) TYPE string.
    CLASS-METHODS get_user_alias RETURNING VALUE(rv_alias) TYPE string.
    CLASS-METHODS get_user_formatted_name RETURNING VALUE(rv_name) TYPE string.
    CLASS-METHODS get_user_language_abap_format RETURNING VALUE(rv_language) TYPE string.
ENDCLASS.

CLASS cl_abap_context_info IMPLEMENTATION.
  METHOD get_system_date.
    rv_date = sy-datum.
  ENDMETHOD.

  METHOD get_system_time.
    rv_time = sy-uzeit.
  ENDMETHOD.

  METHOD get_user_technical_name.
    rv_name = sy-uname.
  ENDMETHOD.

  METHOD get_user_alias.
    rv_alias = sy-uname.
  ENDMETHOD.

  METHOD get_user_formatted_name.
    rv_name = sy-uname.
  ENDMETHOD.

  METHOD get_user_language_abap_format.
    rv_language = sy-langu.
  ENDMETHOD.
ENDCLASS.
