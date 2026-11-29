CLASS lhc_Ticket DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    CONSTANTS:
      BEGIN OF ticket_status,
        new         TYPE c LENGTH 1 VALUE 'N',
        in_progress TYPE c LENGTH 1 VALUE 'P',
        resolved    TYPE c LENGTH 1 VALUE 'R',
        closed      TYPE c LENGTH 1 VALUE 'C',
      END OF ticket_status.

    METHODS get_global_authorizations IMPORTING requested_authorizations TYPE zrap_dt_zhd_r_ticket=>ts_e1_gauth_req CHANGING result TYPE zrap_dt_zhd_r_ticket=>ts_e1_gauth_res failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS get_instance_authorizations IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys requested_authorizations TYPE zrap_dt_zhd_r_ticket=>ts_e1_iauth_req CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_iauth_res failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS get_instance_features IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys requested_features TYPE zrap_dt_zhd_r_ticket=>ts_e1_ifeat_req CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_ifeat_res failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS takeOver IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_a1_imp CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_a1_res mapped TYPE zrap_dt_zhd_r_ticket=>ts_mapped_early failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS resolve IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_a2_imp CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_a2_res mapped TYPE zrap_dt_zhd_r_ticket=>ts_mapped_early failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS reopen IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_a3_imp CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_a3_res mapped TYPE zrap_dt_zhd_r_ticket=>ts_mapped_early failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS close IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_a4_imp CHANGING result TYPE zrap_dt_zhd_r_ticket=>tt_e1_a4_res mapped TYPE zrap_dt_zhd_r_ticket=>ts_mapped_early failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS setDefaults IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys CHANGING failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS setTeam IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys CHANGING failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_early reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_early
.

    METHODS validateCategory IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys CHANGING failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_late reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_late
.

    METHODS validatePriority IMPORTING keys TYPE zrap_dt_zhd_r_ticket=>tt_e1_keys CHANGING failed TYPE zrap_dt_zhd_r_ticket=>ts_failed_late reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_late
.
ENDCLASS.

CLASS lhc_Ticket IMPLEMENTATION.

  METHOD get_global_authorizations.
    " creating a ticket: activity 01 of ZAO_HDTKT, whatever the team
    IF requested_authorizations-%create = if_abap_behv=>mk-on.
      AUTHORITY-CHECK OBJECT 'ZAO_HDTKT' ID 'ACTVT' FIELD '01' ID 'ZHD_TEAM' DUMMY.
      result-%create = COND #( WHEN sy-subrc = 0 THEN if_abap_behv=>auth-allowed ELSE if_abap_behv=>auth-unauthorized ).
    ENDIF.
    " the changes are checked per ticket: its requester, or an agent of its team
    IF requested_authorizations-%update = if_abap_behv=>mk-on.
      result-%update = if_abap_behv=>auth-allowed.
    ENDIF.
    IF requested_authorizations-%action-takeOver = if_abap_behv=>mk-on.
      result-%action-takeOver = if_abap_behv=>auth-allowed.
    ENDIF.
    IF requested_authorizations-%action-resolve = if_abap_behv=>mk-on.
      result-%action-resolve = if_abap_behv=>auth-allowed.
    ENDIF.
    IF requested_authorizations-%action-reopen = if_abap_behv=>mk-on.
      result-%action-reopen = if_abap_behv=>auth-allowed.
    ENDIF.
    IF requested_authorizations-%action-close = if_abap_behv=>mk-on.
      result-%action-close = if_abap_behv=>auth-allowed.
    ENDIF.
    " deleting a ticket: activity 06, the managers
    IF requested_authorizations-%delete = if_abap_behv=>mk-on.
      AUTHORITY-CHECK OBJECT 'ZAO_HDTKT' ID 'ACTVT' FIELD '06' ID 'ZHD_TEAM' DUMMY.
      result-%delete = COND #( WHEN sy-subrc = 0 THEN if_abap_behv=>auth-allowed ELSE if_abap_behv=>auth-unauthorized ).
    ENDIF.
  ENDMETHOD.

  METHOD get_instance_authorizations.
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `TEAM CREATEDBY` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( CHANGING failed = failed ).





    LOOP AT tickets INTO DATA(ticket).
      " the requester of the ticket
      DATA(owner) = xsdbool( ticket-CreatedBy = sy-uname ).
      " an agent of the team of the ticket (activity 02 for this team)
      AUTHORITY-CHECK OBJECT 'ZAO_HDTKT' ID 'ACTVT' FIELD '02' ID 'ZHD_TEAM' FIELD ticket-Team.
      DATA(agent) = xsdbool( sy-subrc = 0 ).
      AUTHORITY-CHECK OBJECT 'ZAO_HDTKT' ID 'ACTVT' FIELD '06' ID 'ZHD_TEAM' FIELD ticket-Team.
      DATA(manager) = xsdbool( sy-subrc = 0 ).

      DATA(requester_or_agent) = COND #( WHEN owner = abap_true OR agent = abap_true
                                         THEN if_abap_behv=>auth-allowed ELSE if_abap_behv=>auth-unauthorized ).
      DATA(agent_only) = COND #( WHEN agent = abap_true
                                 THEN if_abap_behv=>auth-allowed ELSE if_abap_behv=>auth-unauthorized ).
      APPEND VALUE #( %tky              = ticket-%tky
                      %update           = requester_or_agent
                      %delete           = COND #( WHEN manager = abap_true
                                                  THEN if_abap_behv=>auth-allowed ELSE if_abap_behv=>auth-unauthorized )
                      %action-takeOver  = agent_only
                      %action-resolve   = agent_only
                      %action-reopen    = requester_or_agent
                      %action-close     = requester_or_agent ) TO result.
    ENDLOOP.
  ENDMETHOD.

  METHOD get_instance_features.
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `STATUS ASSIGNEDTO` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( CHANGING failed = failed ).





    result = VALUE #( FOR ticket IN tickets
      LET open = xsdbool( ticket-Status = ticket_status-new OR ticket-Status = ticket_status-in_progress )
          enabled = if_abap_behv=>fc-o-enabled
          disabled = if_abap_behv=>fc-o-disabled IN
      ( %tky             = ticket-%tky
        " a resolved or closed ticket is no longer edited: reopen it first
        %update          = COND #( WHEN open = abap_true THEN enabled ELSE disabled )
        %assoc-_Comment  = COND #( WHEN ticket-Status <> ticket_status-closed THEN enabled ELSE disabled )
        " take over a new ticket, or one another agent works on
        %action-takeOver = COND #( WHEN ticket-Status = ticket_status-new
                                     OR ( ticket-Status = ticket_status-in_progress AND ticket-AssignedTo <> sy-uname )
                                   THEN enabled ELSE disabled )
        %action-resolve  = COND #( WHEN ticket-Status = ticket_status-in_progress THEN enabled ELSE disabled )
        %action-reopen   = COND #( WHEN ticket-Status = ticket_status-resolved THEN enabled ELSE disabled )
        %action-close    = COND #( WHEN ticket-Status = ticket_status-resolved THEN enabled ELSE disabled ) ) ).
  ENDMETHOD.

  METHOD takeOver.
    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `STATUS ASSIGNEDTO` rows = VALUE zrap_dt_zhd_r_ticket=>tt_e1_upd( FOR key IN keys ( %tky = key-%tky Status = ticket_status-in_progress AssignedTo = sy-uname ) ) ). zrap_eml=>end( ).







    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `*` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    result = VALUE #( FOR ticket IN tickets ( %tky = ticket-%tky %param = ticket ) ).
    reported-ticket = VALUE #( FOR ticket IN tickets
                               ( %tky = ticket-%tky
                                 %msg = new_message( id       = 'ZHD_TICKET'
                                                     number   = '003'
                                                     severity = if_abap_behv_message=>severity-success
                                                     v1       = ticket-TicketID
                                                     v2       = sy-uname ) ) ).
  ENDMETHOD.

  METHOD resolve.
    DATA updates TYPE zrap_dt_zhd_r_ticket=>tt_e1_upd.

    LOOP AT keys INTO DATA(key).
      IF key-%param-Resolution IS INITIAL.
        APPEND VALUE #( %tky = key-%tky ) TO failed-ticket.
        APPEND VALUE #( %tky = key-%tky
                        %msg = new_message( id       = 'ZHD_TICKET'
                                            number   = '004'
                                            severity = if_abap_behv_message=>severity-error ) ) TO reported-ticket.
        CONTINUE.
      ENDIF.
      APPEND VALUE #( %tky       = key-%tky
                      Status     = ticket_status-resolved
                      Resolution = key-%param-Resolution ) TO updates.
    ENDLOOP.
    CHECK updates IS NOT INITIAL.

    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `STATUS RESOLUTION` rows = updates ). zrap_eml=>end( ).




    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `*` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( updates ) CHANGING result = tickets ). zrap_eml=>end( ).




    result = VALUE #( FOR ticket IN tickets ( %tky = ticket-%tky %param = ticket ) ).
    reported-ticket = VALUE #( BASE reported-ticket FOR ticket IN tickets
                               ( %tky = ticket-%tky
                                 %msg = new_message( id       = 'ZHD_TICKET'
                                                     number   = '005'
                                                     severity = if_abap_behv_message=>severity-success
                                                     v1       = ticket-TicketID ) ) ).
  ENDMETHOD.

  METHOD reopen.
    " back to the agent who resolved it
    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `STATUS RESOLUTION` rows = VALUE zrap_dt_zhd_r_ticket=>tt_e1_upd( FOR key IN keys ( %tky = key-%tky Status = ticket_status-in_progress Resolution = '' ) ) ). zrap_eml=>end( ).







    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `*` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    result = VALUE #( FOR ticket IN tickets ( %tky = ticket-%tky %param = ticket ) ).
  ENDMETHOD.

  METHOD close.
    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `STATUS` rows = VALUE zrap_dt_zhd_r_ticket=>tt_e1_upd( FOR key IN keys ( %tky = key-%tky Status = ticket_status-closed ) ) ). zrap_eml=>end( ).






    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `*` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    result = VALUE #( FOR ticket IN tickets ( %tky = ticket-%tky %param = ticket ) ).
  ENDMETHOD.

  METHOD setDefaults.
    " a new ticket: status N, priority 3 (medium) when none is given
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `STATUS PRIORITY` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    DELETE tickets WHERE Status IS NOT INITIAL.
    CHECK tickets IS NOT INITIAL.

    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `STATUS PRIORITY` rows = VALUE zrap_dt_zhd_r_ticket=>tt_e1_upd( FOR ticket IN tickets ( %tky = ticket-%tky Status = ticket_status-new Priority = COND #( WHEN ticket-Priority IS INITIAL THEN '3' ELSE ticket-Priority ) ) ) ). zrap_eml=>end( ).






  ENDMETHOD.

  METHOD setTeam.
    " the team of the category handles the ticket
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `CATEGORY TEAM` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    CHECK tickets IS NOT INITIAL.
    SELECT category, team FROM zhd_category
      FOR ALL ENTRIES IN @tickets
      WHERE category = @tickets-Category
      INTO TABLE @DATA(categories).

    DATA updates TYPE zrap_dt_zhd_r_ticket=>tt_e1_upd.
    LOOP AT tickets INTO DATA(ticket).
      READ TABLE categories INTO DATA(category) WITH KEY category = ticket-Category.
      DATA(team) = COND #( WHEN sy-subrc = 0 THEN category-team ELSE '' ).
      IF team <> ticket-Team.
        APPEND VALUE #( %tky = ticket-%tky Team = team ) TO updates.
      ENDIF.
    ENDLOOP.
    CHECK updates IS NOT INITIAL.

    zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>modify( bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` operation = `UPDATE` fields = `TEAM` rows = updates ). zrap_eml=>end( ).



  ENDMETHOD.

  METHOD validateCategory.
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `CATEGORY` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    CHECK tickets IS NOT INITIAL.
    SELECT category FROM zhd_category
      FOR ALL ENTRIES IN @tickets
      WHERE category = @tickets-Category
      INTO TABLE @DATA(categories).

    LOOP AT tickets INTO DATA(ticket).
      APPEND VALUE #( %tky = ticket-%tky %state_area = 'VALIDATE_CATEGORY' ) TO reported-ticket.
      IF NOT line_exists( categories[ category = ticket-Category ] ).
        APPEND VALUE #( %tky = ticket-%tky ) TO failed-ticket.
        APPEND VALUE #( %tky              = ticket-%tky
                        %state_area       = 'VALIDATE_CATEGORY'
                        %element-Category = if_abap_behv=>mk-on
                        %msg              = new_message( id       = 'ZHD_TICKET'
                                                         number   = '001'
                                                         severity = if_abap_behv_message=>severity-error
                                                         v1       = ticket-Category ) ) TO reported-ticket.
      ENDIF.
    ENDLOOP.
  ENDMETHOD.

  METHOD validatePriority.
    DATA tickets TYPE zrap_dt_zhd_r_ticket=>tt_e1_rres. zrap_eml=>begin( bdef = `ZHD_R_TICKET` local = abap_true ). zrap_eml=>read( EXPORTING bdef = `ZHD_R_TICKET` entity = `ZHD_R_TICKET` fields = `PRIORITY` keys = CORRESPONDING zrap_dt_zhd_r_ticket=>tt_e1_rimp( keys ) CHANGING result = tickets ). zrap_eml=>end( ).




    CHECK tickets IS NOT INITIAL.
    SELECT priority FROM zhd_priority
      FOR ALL ENTRIES IN @tickets
      WHERE priority = @tickets-Priority
      INTO TABLE @DATA(priorities).

    LOOP AT tickets INTO DATA(ticket).
      APPEND VALUE #( %tky = ticket-%tky %state_area = 'VALIDATE_PRIORITY' ) TO reported-ticket.
      IF NOT line_exists( priorities[ priority = ticket-Priority ] ).
        APPEND VALUE #( %tky = ticket-%tky ) TO failed-ticket.
        APPEND VALUE #( %tky              = ticket-%tky
                        %state_area       = 'VALIDATE_PRIORITY'
                        %element-Priority = if_abap_behv=>mk-on
                        %msg              = new_message( id       = 'ZHD_TICKET'
                                                         number   = '002'
                                                         severity = if_abap_behv_message=>severity-error
                                                         v1       = ticket-Priority ) ) TO reported-ticket.
      ENDIF.
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.

CLASS lsc_zhd_r_ticket DEFINITION INHERITING FROM cl_abap_behavior_saver.
  PROTECTED SECTION.
    METHODS adjust_numbers CHANGING mapped TYPE zrap_dt_zhd_r_ticket=>ts_mapped_late reported TYPE zrap_dt_zhd_r_ticket=>ts_reported_late.
ENDCLASS.

CLASS lsc_zhd_r_ticket IMPLEMENTATION.

  METHOD adjust_numbers.
    " the tickets: the next numbers of the interval 01 of the number range object ZHD_TICKET
    IF mapped-ticket IS NOT INITIAL.
      TRY.
          cl_numberrange_runtime=>number_get(
            EXPORTING
              nr_range_nr       = '01'
              object            = 'ZHD_TICKET'
              quantity          = CONV #( lines( mapped-ticket ) )
            IMPORTING
              number            = DATA(last_number)
              returned_quantity = DATA(quantity) ).
        CATCH cx_number_ranges INTO DATA(error).
          RAISE SHORTDUMP error.
      ENDTRY.
      DATA next_ticket TYPE n LENGTH 8.
      next_ticket = last_number - quantity.
      LOOP AT mapped-ticket ASSIGNING FIELD-SYMBOL(<ticket>).
        next_ticket = next_ticket + 1.
        <ticket>-TicketID = next_ticket.
      ENDLOOP.
    ENDIF.

    " the comments: the final number of their ticket (new or not), then the next comment numbers of that ticket
    TYPES: BEGIN OF ty_counter,
             ticket_id TYPE n LENGTH 8,
             last      TYPE n LENGTH 4,
           END OF ty_counter.
    DATA counters TYPE SORTED TABLE OF ty_counter WITH UNIQUE KEY ticket_id.
    LOOP AT mapped-comment ASSIGNING FIELD-SYMBOL(<comment>).
      <comment>-TicketID = <comment>-%tmp-TicketID.
      LOOP AT mapped-ticket ASSIGNING <ticket> WHERE %tmp-TicketID = <comment>-%tmp-TicketID.
        <comment>-TicketID = <ticket>-TicketID.
      ENDLOOP.
      READ TABLE counters ASSIGNING FIELD-SYMBOL(<counter>) WITH TABLE KEY ticket_id = <comment>-TicketID.
      IF sy-subrc <> 0.
        DATA last_comment TYPE zhd_comment-comment_no. SELECT MAX( comment_no ) FROM zhd_comment WHERE ticket_id = @<comment>-TicketID INTO @last_comment.
        INSERT VALUE #( ticket_id = <comment>-TicketID last = last_comment ) INTO TABLE counters ASSIGNING <counter>.
      ENDIF.
      <counter>-last = <counter>-last + 1.
      <comment>-CommentNo = <counter>-last.
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.
