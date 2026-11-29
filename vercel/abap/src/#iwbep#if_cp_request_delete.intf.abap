INTERFACE /iwbep/if_cp_request_delete PUBLIC.
  METHODS set_if_match IMPORTING iv_if_match TYPE csequence.
  METHODS execute RAISING /iwbep/cx_gateway.
ENDINTERFACE.
