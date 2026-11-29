CLASS cx_nr_object_not_found DEFINITION PUBLIC INHERITING FROM cx_number_ranges CREATE PUBLIC.
  PUBLIC SECTION.
    METHODS constructor
      IMPORTING textid    LIKE textid OPTIONAL
                previous  LIKE previous OPTIONAL
                zrap_text TYPE string OPTIONAL.
ENDCLASS.

CLASS cx_nr_object_not_found IMPLEMENTATION.
  METHOD constructor.
    super->constructor( textid = textid previous = previous zrap_text = zrap_text ).
  ENDMETHOD.
ENDCLASS.
