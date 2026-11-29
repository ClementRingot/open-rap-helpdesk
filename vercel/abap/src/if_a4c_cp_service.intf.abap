INTERFACE if_a4c_cp_service PUBLIC.
  TYPES ty_authn_mode TYPE c LENGTH 1.
  CONSTANTS service_specific TYPE ty_authn_mode VALUE 'S'.
  CONSTANTS user_propagation TYPE ty_authn_mode VALUE 'U'.
ENDINTERFACE.
