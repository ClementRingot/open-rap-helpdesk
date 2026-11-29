INTERFACE /iwbep/if_cp_resource_entity PUBLIC.
  METHODS create_request_for_read RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_read RAISING /iwbep/cx_gateway.
  METHODS create_request_for_update
    IMPORTING iv_update_semantic TYPE csequence DEFAULT 'PATCH'
    RETURNING VALUE(ro_request)  TYPE REF TO /iwbep/if_cp_request_update
    RAISING   /iwbep/cx_gateway.
  METHODS create_request_for_delete RETURNING VALUE(ro_request) TYPE REF TO /iwbep/if_cp_request_delete RAISING /iwbep/cx_gateway.
ENDINTERFACE.
