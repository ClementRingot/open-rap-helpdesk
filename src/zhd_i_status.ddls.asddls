@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Ticket status'
@ObjectModel.resultSet.sizeCategory: #XS
define view entity ZHD_I_Status
  as select from zhd_status
{
      @ObjectModel.text.element: [ 'StatusName' ]
      @EndUserText.label: 'Status'
  key status      as Status,
      @EndUserText.label: 'Status'
      status_name as StatusName,
      @EndUserText.label: 'Criticality'
      criticality as Criticality
}
