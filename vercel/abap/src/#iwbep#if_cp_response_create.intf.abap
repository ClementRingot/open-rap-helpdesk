INTERFACE /iwbep/if_cp_response_create PUBLIC.
  METHODS get_business_data EXPORTING es_business_data TYPE data RAISING /iwbep/cx_gateway.
ENDINTERFACE.
