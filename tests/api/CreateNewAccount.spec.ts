//Create and retrieve account
import {test, expect, request} from '@playwright/test';
test("Create new account", async({request})=> {
   const response= await request.post('https://parabank.parasoft.com/parabank/services/bank/createAccount', 
        {
            data
            {
                 "customerID" : 245;
                 "newAccountType" : "SAVINGS",
                 "fromAccountId" : 123
            }

              .headers("Content-Type":"Application-Json", "Authorization": "Bearer-token");
            expect(response.status).toBe(200);
            const responseBody=  response.json;
            expect(responseBody).toBeLessThan(20000);
           const accountId=responseBody.ID;

    });


    test("Retrieve Account ID", async({request})=>{
        const response =await request.get("https://parabank.parasoft.com/parabank/services/bank/accounts/{accountId}");
        const responseBody=await response.json();
        expect(response.status()).toBe(200);
        const accountHolderName=responseBody.accountName();
        console.log(responseBody.accountHolderName);
        
    }
