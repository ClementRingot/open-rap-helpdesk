CLASS cl_system_uuid DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    CLASS-METHODS create_uuid_x16_static RETURNING VALUE(uuid) TYPE sysuuid_x16 RAISING cx_uuid_error.
    CLASS-METHODS create_uuid_c32_static RETURNING VALUE(uuid) TYPE sysuuid_c32 RAISING cx_uuid_error.
    CLASS-METHODS create_uuid_c36_static RETURNING VALUE(uuid) TYPE sysuuid_c36 RAISING cx_uuid_error.
ENDCLASS.

CLASS cl_system_uuid IMPLEMENTATION.
  METHOD create_uuid_x16_static.
    uuid = zrap_eml=>uuid( ).
  ENDMETHOD.

  METHOD create_uuid_c32_static.
    DATA raw TYPE sysuuid_x16.
    raw = zrap_eml=>uuid( ).
    uuid = raw.
  ENDMETHOD.

  METHOD create_uuid_c36_static.
    DATA raw TYPE sysuuid_x16.
    DATA hex TYPE c LENGTH 32.
    raw = zrap_eml=>uuid( ).
    hex = raw.
    uuid = |{ hex(8) }-{ hex+8(4) }-{ hex+12(4) }-{ hex+16(4) }-{ hex+20(12) }|.
    TRANSLATE uuid TO LOWER CASE.
  ENDMETHOD.
ENDCLASS.
