

import { test } from '@playwright/test'
import credentials from "../../Data/login.json"

test.use({storageState:"../Data/login.json"})

let data: any // 


test.describe.serial("Hooks Annotation", async () => {

    test.beforeAll(async () => {
        console.log("This is before all block of test execution that connected DB ony once and stores the data locally in a file / variable");
        data = credentials
    })


    test.beforeEach(`Test block in beforeEach`, async ({ page }) => {

        console.log("BeforeEach block for login functionality executes each time a test is invoked");

        //   await page.goto("https://leaftaps.com/opentaps/control/main");
        await page.goto("https://leaftaps.com/opentaps/control/login;jsessionid=58114780DAB0AB5BBBD09EDAF16B08AD.jvm1")

        // await page.locator('//input[@id="username"]').fill(data[0].Username);

        // await page.locator('//input[@id="password"]').fill(data[0].Password);

        // await page.waitForTimeout(3000);

        // await page.locator('//input[@class="decorativeSubmit"]').click();

        await page.locator('//a[contains(text(),"CRM")]').click();

    })


    test("Create Lead Module", async ({ page }) => {

        console.log("Create Lead Module");

        await page.locator('//a[text()="Create Lead"]').click()

    })

    test("Create Account Module", async ({ page }) => {

        console.log("Create Account Module");

        await page.locator('//a[text()="Create Account"]').click()

    })


    test.afterEach("Fecth output of each test", async ({ }, testInfo) => {

        console.log("This is after each block of execution gets executed each time after each module");

        console.log(testInfo.status);

    })

    test.afterAll(async () => { // cleanup proces, db disconnection

        console.log("After all execution happens to disconnect DB");
        console.log("After all test execution collecting the cumulative report and passing on to JIRA");


    })

})

