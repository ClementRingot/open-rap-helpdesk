@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Helpdesk ticket'
@Metadata.allowExtensions: true
@Search.searchable: true
define root view entity ZHD_C_Ticket
  provider contract transactional_query
  as projection on ZHD_R_Ticket
{
      @Search.defaultSearchElement: true
  key TicketID,
      @Search.defaultSearchElement: true
      Title,
      @Search.defaultSearchElement: true
      Description,
      @Consumption.valueHelpDefinition: [{ entity: { name: 'ZHD_I_Category', element: 'Category' }, useForValidation: true }]
      @ObjectModel.text.element: [ 'CategoryName' ]
      Category,
      CategoryName,
      @Consumption.valueHelpDefinition: [{ entity: { name: 'ZHD_I_Priority', element: 'Priority' }, useForValidation: true }]
      @ObjectModel.text.element: [ 'PriorityName' ]
      Priority,
      PriorityName,
      PriorityCriticality,
      @Consumption.valueHelpDefinition: [{ entity: { name: 'ZHD_I_Status', element: 'Status' } }]
      @ObjectModel.text.element: [ 'StatusName' ]
      Status,
      StatusName,
      StatusCriticality,
      Team,
      AssignedTo,
      Resolution,
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt,

      _Comment : redirected to composition child ZHD_C_Comment
}
