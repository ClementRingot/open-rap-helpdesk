CLASS zrap_cl_message DEFINITION PUBLIC CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_abap_behv_message.
    DATA text TYPE string READ-ONLY.
    DATA msgid TYPE string READ-ONLY.
    DATA msgno TYPE string READ-ONLY.
    DATA msgv1 TYPE string READ-ONLY.
    DATA msgv2 TYPE string READ-ONLY.
    DATA msgv3 TYPE string READ-ONLY.
    DATA msgv4 TYPE string READ-ONLY.
    METHODS constructor
      IMPORTING severity TYPE if_abap_behv_message=>t_severity
                text     TYPE string OPTIONAL
                msgid    TYPE string OPTIONAL
                msgno    TYPE string OPTIONAL
                msgv1    TYPE string OPTIONAL
                msgv2    TYPE string OPTIONAL
                msgv3    TYPE string OPTIONAL
                msgv4    TYPE string OPTIONAL.
ENDCLASS.

CLASS zrap_cl_message IMPLEMENTATION.
  METHOD constructor.
    if_abap_behv_message~m_severity = severity.
    me->text = text.
    me->msgid = msgid.
    me->msgno = msgno.
    me->msgv1 = msgv1.
    me->msgv2 = msgv2.
    me->msgv3 = msgv3.
    me->msgv4 = msgv4.
    if_t100_message~t100key-msgid = msgid.
    if_t100_message~t100key-msgno = msgno.
    if_t100_dyn_msg~msgty = severity.
    if_t100_dyn_msg~msgv1 = msgv1.
    if_t100_dyn_msg~msgv2 = msgv2.
    if_t100_dyn_msg~msgv3 = msgv3.
    if_t100_dyn_msg~msgv4 = msgv4.
  ENDMETHOD.

  METHOD if_message~get_text.
    IF text IS NOT INITIAL OR msgid IS INITIAL.
      result = text.
      RETURN.
    ENDIF.
    result = zrap_eml=>message_text( id = msgid number = msgno v1 = msgv1 v2 = msgv2 v3 = msgv3 v4 = msgv4 ).
  ENDMETHOD.

  METHOD if_message~get_longtext.
    result = if_message~get_text( ).
  ENDMETHOD.
ENDCLASS.
