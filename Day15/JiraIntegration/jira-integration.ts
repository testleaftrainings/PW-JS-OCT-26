import axios from "axios"

const endpoint = "https://manual-testing-demoproject.atlassian.net/rest/api/2/issue"
const username = "ravindranr90@gmail.com"
const apiKey = "ATATT3xFfGF01KgbFjJDH66DJ5pjL1utOenlMdlJnwRdf1lu9xwkqw8KS01x-wJKPhyUvkn4260-QUWHUQfgZJKNujgJkU9mIuQT-BGNzQlpbgcPHnYoP_o4zoQtuGkiis5s4xmFzosOEsK7QEu0YtsKEIkOoQRBr2VrvmnZhzXIC8h4gf1GrgQ=F2FA3458"
const projectId = "PO"


export async function createJiraIssue(summary: string, description: string) {

    const issueRequestJson = {
        "fields": {
            "project": {
                "key": projectId
            },
            "summary": summary,
            "description": description,
            "issuetype": {
                "name": "Bug"
            }
        }

    }

    await axios.post(endpoint, issueRequestJson,
        {
            auth: {
                username: username,
                password: apiKey
            },
            headers: {
                'Content-Type': `application/json`
            }
        }

    )

}

//Send the POST request

