INTERFACE /iwbep/if_cp_response_read_lst PUBLIC.
  METHODS get_business_data EXPORTING et_business_data TYPE ANY TABLE RAISING /iwbep/cx_gateway.
  METHODS get_count RETURNING VALUE(rv_count) TYPE int8 RAISING /iwbep/cx_gateway.
ENDINTERFACE.
