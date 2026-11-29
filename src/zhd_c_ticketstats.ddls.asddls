@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Tickets by status and priority'
@Metadata.allowExtensions: true
define view entity ZHD_C_TicketStats
  as select from zhd_ticket
    inner join zhd_status   on zhd_status.status = zhd_ticket.status
    inner join zhd_priority on zhd_priority.priority = zhd_ticket.priority
{
      @EndUserText.label: 'Status'
  key zhd_ticket.status          as Status,
      @EndUserText.label: 'Priority'
  key zhd_ticket.priority        as Priority,
      @EndUserText.label: 'Status'
      zhd_status.status_name     as StatusName,
      @EndUserText.label: 'Priority'
      zhd_priority.priority_name as PriorityName,
      @EndUserText.label: 'Tickets'
      count( * )                 as TicketCount
}
group by
  zhd_ticket.status,
  zhd_ticket.priority,
  zhd_status.status_name,
  zhd_priority.priority_name
