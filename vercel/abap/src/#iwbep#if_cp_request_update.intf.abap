INTERFACE /iwbep/if_cp_request_update PUBLIC.
  CONSTANTS: BEGIN OF gcs_update_semantic,
               patch TYPE c LENGTH 5 VALUE 'PATCH',
               put   TYPE c LENGTH 5 VALUE 'PUT',
             END OF gcs_update_semantic.
  METHODS set_business_data
    IMPORTING is_business_data     TYPE data
              it_provided_property TYPE /iwbep/if_cp_runtime_types=>ty_t_property_path OPTIONAL
    RAISING   /iwbep/cx_gateway.
  METHODS set_if_match IMPORTING iv_if_match TYPE csequence.
  METHODS execute RETURNING VALUE(ro_response) TYPE REF TO /iwbep/if_cp_response_update RAISING /iwbep/cx_gateway.
ENDINTERFACE.
