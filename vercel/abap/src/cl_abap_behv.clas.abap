CLASS cl_abap_behv DEFINITION PUBLIC ABSTRACT.
  PUBLIC SECTION.
  PROTECTED SECTION.
    METHODS new_message
      IMPORTING id            TYPE csequence
                number        TYPE csequence
                severity      TYPE if_abap_behv_message=>t_severity
                v1            TYPE simple OPTIONAL
                v2            TYPE simple OPTIONAL
                v3            TYPE simple OPTIONAL
                v4            TYPE simple OPTIONAL
      RETURNING VALUE(obj)    TYPE REF TO if_abap_behv_message.
    METHODS new_message_with_text
      IMPORTING severity      TYPE if_abap_behv_message=>t_severity DEFAULT if_abap_behv_message=>severity-error
                text          TYPE csequence OPTIONAL
      RETURNING VALUE(obj)    TYPE REF TO if_abap_behv_message.
ENDCLASS.

CLASS cl_abap_behv IMPLEMENTATION.
  METHOD new_message.
    DATA t1 TYPE string.
    DATA t2 TYPE string.
    DATA t3 TYPE string.
    DATA t4 TYPE string.
    IF v1 IS SUPPLIED.
      t1 = |{ v1 }|.
    ENDIF.
    IF v2 IS SUPPLIED.
      t2 = |{ v2 }|.
    ENDIF.
    IF v3 IS SUPPLIED.
      t3 = |{ v3 }|.
    ENDIF.
    IF v4 IS SUPPLIED.
      t4 = |{ v4 }|.
    ENDIF.
    obj = NEW zrap_cl_message( severity = severity msgid = |{ id }| msgno = |{ number }| msgv1 = t1 msgv2 = t2 msgv3 = t3 msgv4 = t4 ).
  ENDMETHOD.

  METHOD new_message_with_text.
    obj = NEW zrap_cl_message( severity = severity text = |{ text }| ).
  ENDMETHOD.
ENDCLASS.
