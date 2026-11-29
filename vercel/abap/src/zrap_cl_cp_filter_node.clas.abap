CLASS zrap_cl_cp_filter_node DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_filter_node.
    DATA expression TYPE string READ-ONLY.
    METHODS constructor IMPORTING expression TYPE string.
ENDCLASS.

CLASS zrap_cl_cp_filter_node IMPLEMENTATION.
  METHOD constructor.
    me->expression = expression.
  ENDMETHOD.

  METHOD /iwbep/if_cp_filter_node~and.
    DATA other TYPE REF TO zrap_cl_cp_filter_node.
    other ?= io_filter_node.
    ro_filter_node = NEW zrap_cl_cp_filter_node( |({ expression }) and ({ other->expression })| ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_filter_node~or.
    DATA other TYPE REF TO zrap_cl_cp_filter_node.
    other ?= io_filter_node.
    ro_filter_node = NEW zrap_cl_cp_filter_node( |({ expression }) or ({ other->expression })| ).
  ENDMETHOD.

  METHOD /iwbep/if_cp_filter_node~not.
    ro_filter_node = NEW zrap_cl_cp_filter_node( |not ({ expression })| ).
  ENDMETHOD.
ENDCLASS.
