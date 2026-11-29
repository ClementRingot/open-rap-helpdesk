INTERFACE /iwbep/if_cp_request_read PUBLIC.
  METHODS set_select_properties IMPORTING it_select_property TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read.
  METHODS execute RETURNING VALUE(ro_response) TYPE REF TO /iwbep/if_cp_response_read RAISING /iwbep/cx_gateway.
ENDINTERFACE.
