

import { test } from "@playwright/test";
import { LoginPage } from "../pages/01-loginPage";
import { WelcomePage } from "../pages/02-welcomePage";
import { HomePage } from "../pages/03-homePage";
import { LeadPage } from "../pages/04-leadsPage";
import { CreateLeadPage } from "../pages/05-createLeadPage";
import { ViewLeadPage } from "../pages/06-viewLeadPage";

type myFixture = {
    loginfix: LoginPage,
    wpfix: WelcomePage,
    hpfix: HomePage,
    lpfix: LeadPage,
    clpfix: CreateLeadPage,
    vpfix: ViewLeadPage
}


export const test1 = test.extend<myFixture>({
    // key : value

    loginfix: async ({ page }, use) => {
        const objlop = new LoginPage(page)
        use(objlop) // use() keyword is used to pass the object to the test case
    },

    wpfix: async ({ page }, use) => {
        const objwp = new WelcomePage(page)
        use(objwp) // use() keyword is used to pass the object to the test case
    },

    hpfix: async ({ page }, use) => {
        const objhp = new HomePage(page)
        use(objhp) // use() keyword is used to pass the object to the test case
    },
    lpfix: async ({ page }, use) => {
        const objlp = new LeadPage(page)
        use(objlp) // use() keyword is used to pass the object to the test case
    },
    clpfix: async ({ page }, use) => {
        const objclp = new CreateLeadPage(page)
        use(objclp) // use() keyword is used to pass the object to the test case
    },
    vpfix: async ({ page }, use) => {
        const objvp = new ViewLeadPage(page)
        use(objvp) // use() keyword is used to pass the object to the test case
    },


})


//test=> test runner given by playwright which uses page fixtute

//test1 => test (runner given by playwright which uses page fixtute) as well as custom fixture which handles object creation
//test1 => page fixture + loginfix (which is a fixture for object creation)

// const objwp = new WelcomePage(page)



// const objhp = new HomePage(page)