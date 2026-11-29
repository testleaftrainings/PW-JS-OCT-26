



import { test } from "@playwright/test";
import { createLead, generateToken, retreiveLead } from "./saleforceapiutility";

test.use({ storageState: "Data/salesforcelogin.json" }); // This is script level handling

//Here test.use is the aanotation used to get all those .json file data and inject it inside this test

test("Learn to use playwrightlocators", async ({ page,request }) => {

//Creaitng lead using API path
    await generateToken(request);
    await createLead(request);
    const companyName = await retreiveLead(request);


// Validating the created lead using UI Path

    await page.goto("https://orgfarm-46a0182118-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome");
    await page.getByTitle("App Launcher", { exact: true }).click() // here getByTitle() // title attribute
    await page.locator('//button[text()="View All"]').click()
    await page.getByPlaceholder("Search apps or items...", { exact: true }).fill("Leads"); //here getByPlaceholder() // placeholder attribute

    await page.getByText("Leads", { exact: true }).click();

    await page.getByPlaceholder("Search this list...", { exact: true }).fill(companyName);

    await page.getByPlaceholder("Search this list...", { exact: true }).press("Enter")

    await page.waitForTimeout(6000) // for demo purpose
})
