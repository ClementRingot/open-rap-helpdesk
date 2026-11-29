INTERFACE /iwbep/if_cp_request_read_list PUBLIC.
  METHODS set_top IMPORTING iv_top TYPE i RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS set_skip IMPORTING iv_skip TYPE i RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS request_count RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS request_no_business_data RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS create_filter_factory RETURNING VALUE(ro_filter_factory) TYPE REF TO /iwbep/if_cp_filter_factory.
  METHODS set_filter IMPORTING io_filter_node TYPE REF TO /iwbep/if_cp_filter_node RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS set_select_properties IMPORTING it_select_property TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS set_orderby IMPORTING it_orderby_property TYPE /iwbep/if_cp_runtime_types=>ty_t_sort_order RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list.
  METHODS execute RETURNING VALUE(ro_response) TYPE REF TO /iwbep/if_cp_response_read_lst RAISING /iwbep/cx_gateway.
ENDINTERFACE.
