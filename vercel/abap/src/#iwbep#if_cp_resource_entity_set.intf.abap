INTERFACE /iwbep/if_cp_resource_entity_set PUBLIC.
  METHODS create_request_for_read RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read_list RAISING /iwbep/cx_gateway.
  METHODS create_request_for_create RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_create RAISING /iwbep/cx_gateway.
  METHODS navigate_with_key
    IMPORTING is_key_values     TYPE data
    RETURNING VALUE(ro_resource) TYPE REF TO /iwbep/if_cp_resource_entity
    RAISING   /iwbep/cx_gateway.
ENDINTERFACE.
