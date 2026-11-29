INTERFACE /iwbep/if_cp_registry_types PUBLIC.
  TYPES: BEGIN OF ty_s_proxy_model_key,
           repository_id       TYPE c LENGTH 30,
           proxy_model_id      TYPE c LENGTH 30,
           proxy_model_version TYPE n LENGTH 4,
         END OF ty_s_proxy_model_key.
ENDINTERFACE.
