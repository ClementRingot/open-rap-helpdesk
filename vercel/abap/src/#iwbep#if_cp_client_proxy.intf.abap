INTERFACE /iwbep/if_cp_client_proxy PUBLIC.
  METHODS create_resource_for_entity_set
    IMPORTING iv_entity_set_name TYPE csequence
    RETURNING VALUE(ro_resource) TYPE REF TO /iwbep/if_cp_resource_entity_set
    RAISING   /iwbep/cx_gateway.
ENDINTERFACE.
