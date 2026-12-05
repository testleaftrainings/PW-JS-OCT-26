



import {expect, test} from '@playwright/test'

test.describe.serial("Learn annoations in playwright",async () => {

// test.skip("We are to learn test.skip annotation",async ({page}) => { // we are to use test.skip since the test is not ready for a prticular environment
    
//     await page.goto("https://leaftaps.com/opentaps/control/main");

//     await page.locator('//input[@id="username"]').fill("democsr2");

//     await page.locator('//input[@id="password"]').fill("crmsfa");

//     await page.locator('//input[@class="decorativeSubmit"]').click();

//     await page.locator('//a[contains(text(),"CRM")]').click();

//     await page.waitForTimeout(3000)

// })

// test.fixme("We are to learn test.fixme annotation",async ({page}) => { // we are to use test.fixme when the automation code written is falky / not working as expected
    
//     await page.goto("https://leaftaps.com/opentaps/control/main");

//     await page.locator('//input[@id="username"]').fill("democsr2");

//     await page.locator('//input[@id="password"]').fill("crmsfa");

//     await page.locator('//input[@class="decorativeSubmit"]').click();

//     await page.locator('//a[contains(text(),"CRM")]').click();

//     await page.waitForTimeout(3000)

// })
    

test("Learn about test.fail anootation",async ({page}) => {    
     
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.locator('//input[@id="username"]').fill("democsr2");

    await page.locator('//input[@id="password"]').fill("crmsfa");

   // expect(page.locator('//input[@class="decorativeSubmit"]')).toBeDisabled(); // Here it will fail because the button is not disabled

    await page.locator('//input[@class="decorativeSubmit"]').click();

    await page.locator('//a[contains(text(),"CRM")]').click();

    await page.waitForTimeout(3000)

})
})

