@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Helpdesk ticket'
define root view entity ZHD_R_Ticket
  as select from zhd_ticket
  composition [0..*] of ZHD_R_Comment as _Comment
  association [0..1] to ZHD_I_Category as _Category on $projection.Category = _Category.Category
  association [0..1] to ZHD_I_Priority as _Priority on $projection.Priority = _Priority.Priority
  association [0..1] to ZHD_I_Status   as _Status   on $projection.Status = _Status.Status
{
      @EndUserText.label: 'Ticket'
  key ticket_id              as TicketID,
      @EndUserText.label: 'Title'
      title                  as Title,
      @EndUserText.label: 'Description'
      description            as Description,
      @EndUserText.label: 'Category'
      category               as Category,
      _Category.CategoryName as CategoryName,
      @EndUserText.label: 'Priority'
      priority               as Priority,
      _Priority.PriorityName as PriorityName,
      _Priority.Criticality  as PriorityCriticality,
      @EndUserText.label: 'Status'
      status                 as Status,
      _Status.StatusName     as StatusName,
      _Status.Criticality    as StatusCriticality,
      @EndUserText.label: 'Team'
      team                   as Team,
      @EndUserText.label: 'Assigned To'
      assigned_to            as AssignedTo,
      @EndUserText.label: 'Resolution'
      resolution             as Resolution,
      @EndUserText.label: 'Created By'
      @Semantics.user.createdBy: true
      created_by             as CreatedBy,
      @EndUserText.label: 'Created At'
      @Semantics.systemDateTime.createdAt: true
      created_at             as CreatedAt,
      @EndUserText.label: 'Changed By'
      @Semantics.user.lastChangedBy: true
      last_changed_by        as LastChangedBy,
      @EndUserText.label: 'Changed At'
      @Semantics.systemDateTime.lastChangedAt: true
      last_changed_at        as LastChangedAt,
      @EndUserText.label: 'Local Changed At'
      @Semantics.systemDateTime.localInstanceLastChangedAt: true
      local_last_changed_at  as LocalLastChangedAt,

      _Comment,
      _Category,
      _Priority,
      _Status
}
