@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Ticket category'
@ObjectModel.resultSet.sizeCategory: #XS
define view entity ZHD_I_Category
  as select from zhd_category
{
      @ObjectModel.text.element: [ 'CategoryName' ]
      @EndUserText.label: 'Category'
  key category      as Category,
      @EndUserText.label: 'Category'
      category_name as CategoryName,
      @EndUserText.label: 'Team'
      team          as Team
}
