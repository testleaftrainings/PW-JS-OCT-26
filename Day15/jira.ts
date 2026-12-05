import axios from "axios"

async function createIssue() {


    const response = await axios.post("https://manual-testing-demoproject.atlassian.net/rest/api/2/issue",

        /*****REQUEST BODY****** */
        {
            "fields": {
                "project": {
                    "key": "PO"
                },
                "issuetype": {
                    "name": "Bug"
                },
                "summary": "Test a login page functionality : Created through  PLAYWRIGHT - AXIOS",
                "description": "Checking the login functionality using valide credentials"
            }
        },
        /*****HEADERS AND AUTH****** */
        {
            headers: {
                "Content-Type": "application/json"
            },

            /*****AUTHORIZATION****** */
            auth: {
                "username": "ravindranr90@gmail.com",
                "password": "ATATT3xFfGF01KgbFjJDH66DJ5pjL1utOenlMdlJnwRdf1lu9xwkqw8KS01x-wJKPhyUvkn4260-QUWHUQfgZJKNujgJkU9mIuQT-BGNzQlpbgcPHnYoP_o4zoQtuGkiis5s4xmFzosOEsK7QEu0YtsKEIkOoQRBr2VrvmnZhzXIC8h4gf1GrgQ=F2FA3458"
            }
        }

    )

console.log(response.data);

}

createIssue()


//axios : Third party library specifically for API testing
//Both request fixture and axios does same functionality but request fixture is specific to playwright whereas axios is not 