using {purchaseordersappl.db as database} from '../db/schema';
using {purchaseordersappl.common as common} from '../db/reuse';


service CatalogService @(path: 'CatalogService', require: 'authenticated-user') {

    // entity <Service Name> as projection on <Design time Table Name>
    entity BusinessParterSrv as projection on database.master.BusinessPartners;

    entity AddressSrv        as projection on database.master.Addresses;

    entity EmployeeSrv       as projection on database.master.Employees;

    entity ProductSrv        as projection on database.master.Products;
    @odata.draft.enabled: true
    entity PurchaseOrderSrv  as projection on database.transaction.PurchaseOrders {
        *,
        case OVERALL_STATUS
            when 'N' then 'New'
            when 'P' then 'Paid'
            when 'X' then 'Not Paid'
            when 'C' then 'Cancelled'
            else 'Completed'
            end as OST: String(15) @(title: '{i18n>OVERALL_STATUS}'),
        case OVERALL_STATUS
            when 'N' then 1
            when 'P' then 2
            when 'X' then 2
            when 'C' then 1
            else 3
            end as OSC: Integer,
        case LIFECYCLE_STATUS
            when 'N' then 'Not started'
            when 'S' then 'Started'
            when 'D' then 'Delivered'
            when 'R' then 'Returned'
            else 'Done'
            end as LST: String(15) @(title: '{i18n>LIFECYCLE_STATUS}'),
        case LIFECYCLE_STATUS
            when 'N' then 1
            when 'S' then 2
            when 'D' then 3
            when 'R' then 2
            else 3
            end as LSC: Integer,   
    } actions {
        // Declare Instance Bounded Action
        @cds.odata.bindingparameter.name : 'RAM'
        @Common.SideEffects : {
            TargetProperties : ['RAM/GROSS_AMOUNT']
        }
        action discountPrice();
        // Declare Instance Bounded Function
        function largeOrder() returns array of  PurchaseOrderSrv ;
    };

    entity PurchaseItemSrv   as projection on database.transaction.PurchaseItems;

    // Function is a light-weight component.
    // Declaration of your function - function <function-name>() returns <return-parameter>
    function getHighestSalariedEmployees()                returns array of EmployeeSrv;

    // Action is a heavy-weight component.
    // Decalration of action - action <action-name(<input-parameters>) returns <return-parameters>
    action   createEmployee(Currency_code: String,
                            ID: UUID,
                            accountNumber: String,
                            bankId: String,
                            bankName: String,
                            email: common.Email,
                            gender: common.Gender,
                            language: String,
                            loginName: String,
                            nameFirst: String,
                            nameInitials: String,
                            nameLast: String,
                            nameMiddle: String,
                            phoneNumber: common.PhoneNumber,
                            salaryAmount: common.AmountT) returns array of EmployeeSrv ;

}
