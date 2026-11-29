INTERFACE /iwbep/if_cp_request_create PUBLIC.
  METHODS set_business_data
    IMPORTING is_business_data     TYPE data
              it_provided_property TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path OPTIONAL
    RAISING   /iwbep/cx_gateway.
  METHODS execute RETURNING VALUE(ro_response) TYPE REF TO /iwbep/if_cp_response_create RAISING /iwbep/cx_gateway.
ENDINTERFACE.
