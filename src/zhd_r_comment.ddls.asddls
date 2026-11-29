@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Comment of a helpdesk ticket'
define view entity ZHD_R_Comment
  as select from zhd_comment
  association to parent ZHD_R_Ticket as _Ticket on $projection.TicketID = _Ticket.TicketID
{
      @EndUserText.label: 'Ticket'
  key ticket_id             as TicketID,
      @EndUserText.label: 'Comment'
  key comment_no            as CommentNo,
      @EndUserText.label: 'Comment'
      comment_text          as CommentText,
      @EndUserText.label: 'Written By'
      @Semantics.user.createdBy: true
      created_by            as CreatedBy,
      @EndUserText.label: 'Written At'
      @Semantics.systemDateTime.createdAt: true
      created_at            as CreatedAt,
      @EndUserText.label: 'Local Changed At'
      @Semantics.systemDateTime.localInstanceLastChangedAt: true
      local_last_changed_at as LocalLastChangedAt,

      _Ticket
}
