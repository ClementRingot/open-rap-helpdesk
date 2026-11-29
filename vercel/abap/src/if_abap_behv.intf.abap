INTERFACE if_abap_behv PUBLIC.
  TYPES t_xflag TYPE x LENGTH 1.
  TYPES t_fail_cause TYPE x LENGTH 1.
  CONSTANTS:
    BEGIN OF mk,
      on  TYPE t_xflag VALUE '01',
      off TYPE t_xflag VALUE '00',
    END OF mk.
  CONSTANTS:
    BEGIN OF auth,
      allowed      TYPE t_xflag VALUE '00',
      unauthorized TYPE t_xflag VALUE '01',
    END OF auth.
  CONSTANTS:
    BEGIN OF fc,
      BEGIN OF o,
        enabled  TYPE t_xflag VALUE '00',
        disabled TYPE t_xflag VALUE '01',
      END OF o,
      BEGIN OF f,
        unrestricted            TYPE t_xflag VALUE '00',
        read_only               TYPE t_xflag VALUE '01',
        mandatory               TYPE t_xflag VALUE '02',
        mandatory_and_read_only TYPE t_xflag VALUE '03',
        all                     TYPE t_xflag VALUE '04',
      END OF f,
    END OF fc.
  CONSTANTS:
    BEGIN OF cause,
      unspecific   TYPE t_fail_cause VALUE '00',
      unauthorized TYPE t_fail_cause VALUE '01',
      not_found    TYPE t_fail_cause VALUE '02',
      locked       TYPE t_fail_cause VALUE '03',
      conflict     TYPE t_fail_cause VALUE '04',
      readonly     TYPE t_fail_cause VALUE '05',
      disabled     TYPE t_fail_cause VALUE '06',
      dependency   TYPE t_fail_cause VALUE '07',
    END OF cause.
ENDINTERFACE.
