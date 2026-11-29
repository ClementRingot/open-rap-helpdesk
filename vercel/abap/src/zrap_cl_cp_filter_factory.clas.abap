CLASS zrap_cl_cp_filter_factory DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES /iwbep/if_cp_filter_factory.
    METHODS constructor IMPORTING handle TYPE string set TYPE string.
  PRIVATE SECTION.
    DATA handle TYPE string.
    DATA set TYPE string.
ENDCLASS.

CLASS zrap_cl_cp_filter_factory IMPLEMENTATION.
  METHOD constructor.
    me->handle = handle.
    me->set = set.
  ENDMETHOD.

  METHOD /iwbep/if_cp_filter_factory~create_by_range.
    ro_filter_node = NEW zrap_cl_cp_filter_node( zrap_eml=>odata_filter( handle = handle set = set property = |{ iv_property_path }| range = it_range ) ).
  ENDMETHOD.
ENDCLASS.
