@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Ticket priority'
@ObjectModel.resultSet.sizeCategory: #XS
define view entity ZHD_I_Priority
  as select from zhd_priority
{
      @ObjectModel.text.element: [ 'PriorityName' ]
      @EndUserText.label: 'Priority'
  key priority      as Priority,
      @EndUserText.label: 'Priority'
      priority_name as PriorityName,
      @EndUserText.label: 'Criticality'
      criticality   as Criticality
}
