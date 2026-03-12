module.exports = cds.service.impl( async function() {
    // Step-1 : Get the object from ODATA entities
    let { EmployeeSrv, PurchaseOrderSrv } = this.entities ;

    // Step-2: this.before() - Define a generic handler for the pre-validations / pre-check
    // There are three generic handlers : this.before(), this.after(), this.on()
    this.before('UPDATE', EmployeeSrv, (request, response ) =>{
        console.log("Salary : ", request.data.salaryAmount);
        if (parseFloat(request.data.salaryAmount) >= 100000) {
            request.error(500, "Please get the approval from your line manager.")
        }
    })

    // Implementation of my function
    this.on('getHighestSalariedEmployees', async(request, response) =>{
        try {
            // Step-1 : Creating an object for the transaction
            const transaction = cds.tx(request) ;

            // Step-2 : Get Salaries of an employees using Transaction object
            const response = await transaction.read(EmployeeSrv).orderBy({
                salaryAmount : 'desc'
            }).limit(10) ;

            // Step-3 : Display the employee salaries
            return response ;

        } catch (error) {
            return "Error : " + error.toString();
        }
    })

    // Implementation of my action
    this.on('createEmployee', async(request, response) => {

        // Getting the input data from your service
        const dataset = request.data ;

        // Here, we are inserting a record into EmployeeSrv using cds.tx().run
        let returndata = await cds.tx(request).run([
            INSERT.into(EmployeeSrv).entries(dataset)
        ]).then((resolve, reject)=>{
            if(typeof(resolve) !== undefined) {
                return request.data ;
            } else {
                request.error(500, "Error in creating the employee information")
            }
        }).catch(err =>{
            request.error(500, "There is an error : " + err.toString());
        });

        return returndata;

    })

    // Implementation of instance bounded action
    this.on('discountPrice', async(request, response) =>{
        try {
            // Step-1 : Get parameters(which is ID) from the entity
            const ID = request.params[0] ;

            // Step-2: Creating object for transaction service using request
            const transaction = cds.tx(request) ;

            // Step-3 : Update the purchase order service(discount on Gross Amount, Net Amount, Tax Amount)
            await transaction.update(PurchaseOrderSrv).with({
                GROSS_AMOUNT : {
                    '-=' : 1000
                },
                NET_AMOUNT : {
                    '-=' : 800
                },
                TAX_AMOUNT : {
                    '-=' : 200
                }
            }).where(ID) ;
        } catch (error) {
            return "Error : " + error.toString();
        }
    })

    // Implementation of Instance Bounded Function
    this.on('largeOrder', async(request, response) =>{
        try {
            // Step-1 : Create Object for transaction service using request
            const transaction = cds.tx(request);

            // Step-2 : REad the purchase orders based on Gross Amount
            const reply = await transaction.read(PurchaseOrderSrv).orderBy({
                GROSS_AMOUNT : 'desc'
            }).limit(1);

            // Step-3 : Return the response
            return reply ;

        } catch (error) {
            return "Error : " + error.toString();
        }
    })
})