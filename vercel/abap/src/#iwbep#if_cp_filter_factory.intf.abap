INTERFACE /iwbep/if_cp_filter_factory PUBLIC.
  METHODS create_by_range
    IMPORTING iv_property_path     TYPE csequence
              it_range             TYPE ANY TABLE
    RETURNING VALUE(ro_filter_node) TYPE REF TO /iwbep/if_cp_filter_node
    RAISING   /iwbep/cx_gateway.
ENDINTERFACE.
