@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Comment of a helpdesk ticket'
@Metadata.allowExtensions: true
define view entity ZHD_C_Comment
  as projection on ZHD_R_Comment
{
  key TicketID,
  key CommentNo,
      CommentText,
      CreatedBy,
      CreatedAt,
      LocalLastChangedAt,

      _Ticket : redirected to parent ZHD_C_Ticket
}
