CLASS cl_numberrange_runtime DEFINITION PUBLIC FINAL CREATE PRIVATE.
  PUBLIC SECTION.
    TYPES nr_number TYPE n LENGTH 20.
    TYPES nr_interval TYPE c LENGTH 2.
    TYPES nr_object TYPE c LENGTH 10.
    TYPES nr_subobject TYPE c LENGTH 20.
    TYPES nr_toyear TYPE n LENGTH 4.
    TYPES nr_returncode TYPE c LENGTH 1.
    TYPES nr_quantity TYPE i.
    CLASS-METHODS number_get
      IMPORTING nr_range_nr       TYPE nr_interval
                object            TYPE nr_object
                quantity          TYPE nr_quantity DEFAULT 1
                subobject         TYPE nr_subobject OPTIONAL
                toyear            TYPE nr_toyear OPTIONAL
                ignore_buffer     TYPE abap_bool OPTIONAL
      EXPORTING number            TYPE nr_number
                returncode        TYPE nr_returncode
                returned_quantity TYPE nr_quantity
      RAISING   cx_nr_object_not_found
                cx_number_ranges.
    CLASS-METHODS number_check
      IMPORTING nr_range_nr TYPE nr_interval
                object      TYPE nr_object
                number      TYPE nr_number
                subobject   TYPE nr_subobject OPTIONAL
                toyear      TYPE nr_toyear OPTIONAL
      EXPORTING returncode  TYPE nr_returncode
      RAISING   cx_nr_object_not_found
                cx_number_ranges.
ENDCLASS.

CLASS cl_numberrange_runtime IMPLEMENTATION.
  METHOD number_get.
    DATA text TYPE string.
    zrap_eml=>number_get( EXPORTING object     = |{ object }|
                                    subobject  = |{ subobject }|
                                    interval   = |{ nr_range_nr }|
                                    toyear     = |{ toyear }|
                                    quantity   = quantity
                          IMPORTING number     = text
                                    returncode = returncode
                                    returned   = returned_quantity ).
    number = text.
  ENDMETHOD.

  METHOD number_check.
    zrap_eml=>number_check( EXPORTING object     = |{ object }|
                                      subobject  = |{ subobject }|
                                      interval   = |{ nr_range_nr }|
                                      toyear     = |{ toyear }|
                                      number     = |{ number }|
                            IMPORTING returncode = returncode ).
  ENDMETHOD.
ENDCLASS.
