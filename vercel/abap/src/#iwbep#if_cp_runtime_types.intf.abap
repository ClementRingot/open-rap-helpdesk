INTERFACE /iwbep/if_cp_runtime_types PUBLIC.
  TYPES ty_entity_set_name TYPE c LENGTH 128.
  TYPES ty_entity_type_name TYPE c LENGTH 128.
  TYPES ty_complex_type_name TYPE c LENGTH 128.
  TYPES ty_property_path TYPE string.
  TYPES ty_t_property_path TYPE STANDARD TABLE OF ty_property_path WITH EMPTY KEY.
  TYPES: BEGIN OF ty_s_sort_order,
           property_path TYPE ty_property_path,
           descending    TYPE abap_bool,
         END OF ty_s_sort_order,
         ty_t_sort_order TYPE STANDARD TABLE OF ty_s_sort_order WITH EMPTY KEY.
ENDINTERFACE.
