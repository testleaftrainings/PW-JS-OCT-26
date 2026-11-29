

/* UI Automation // page fixture
-----------------

// const browser = await chromium.launch() // First action
// const context = await browser.newContext() // Second action : newContext() // Incognito / Inprivate session
// const page = await context.newPage()
await page.goto("")

API Automation    // request fixture
---------------
const apicontext = await request.newContext(); //newContext is an isolated environment for API testing
await apicontext.post("https://orgfarm-46a0182118-dev-ed.develop.my.salesforce.com/services/oauth2/token")

await request.post("")
*/

/* Important API details that is required from the developer to perform API testing?

1. Endpoint
2. CRUD : POST, GET,...
3. Authorization
4. Headers : application/json
5. Request Body:
{
"FirstName":"Ravindran",
"LastName":"R",
"Company":"Testleaf",
"Salutation":"Mr."
}

*/


import { expect, test } from "@playwright/test"

let url: any // global declaration is done so that url can be used across all the tests
let token: any

test.describe.serial("CRUD operation in salesforce application",async () => { // here we are grouping the 2 tests and executing in serial way
 
    test("Generate Access Token", async ({ request }) => {


    const response = await request.post("https://orgfarm-46a0182118-dev-ed.develop.my.salesforce.com/services/oauth2/token",
        //SERIALIZATION : Object data is converted to JSON to pass the data through the network to communicate with server
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            form: {
                "grant_type": "client_credentials",
                "client_id": "3MVG9HtWXcDGV.nEdpstcH7JkrizXqXAIHyplahSn1vHxFI7Ft3UCfmwEGhDpdpSJrHb3JSjfMjWBHSlTvXKD",
                "client_secret": "D5BB8D1ED61000FD2C258C51C347B7C22B747DAC7C4F05F5BBA7AF46DDFC9319"
            }
        }
    )

    const responseBody = await response.json()
    console.log(responseBody) // DESERILIZATION
    //When a request comes from the server through the network it is in a light weight format called JSON , 
    // but if the system needs the data in object format we need to convert it , and this process is called as DESERIALIZATION

    token = responseBody.access_token
    console.log(token);

    url = responseBody.instance_url
    console.log(url);

    // let tokenType = responseBody.token_type
    // console.log(tokenType);

    console.log(response.status()) // Status number
    console.log(response.statusText());// status text 

    expect(response.status()).toBe(200);
     expect(response.statusText()).toBe("OK");
    




})

test("Create lead using API request fixture", async ({ request }) => {

    const response = await request.post(`${url}/services/data/v65.0/sobjects/lead/`,
        {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            data: {
                "FirstName": "Ravindran",
                "LastName": "R",
                "Company": "Testleaf-FromPlaywrightAPIAutomation",
                "Salutation": "Mr."
            }

        }
    )

    const leadResponseBody = await response.json()
    console.log(leadResponseBody);
    

})

})

