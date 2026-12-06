import { test } from "@playwright/test";

import { LoginPage } from "../pages/01-loginPage";
import { WelcomePage } from "../pages/02-welcomePage";
import { HomePage } from "../pages/03-homePage";
import { LeadPage } from "../pages/04-leadsPage";
import { CreateLeadPage } from "../pages/05-createLeadPage";
import { ViewLeadPage } from "../pages/06-viewLeadPage";
import dotenv from "dotenv";
import data from "../Data/login.json"
import { test1 } from "../utility/customFixture";

dotenv.config({path:"Data/prod.env"})

test1("Learn Page Object Model in LoginPage",async ({page,loginfix,wpfix,hpfix,lpfix,clpfix,vpfix}) => {
    
//const objlop = new LoginPage(page)

await loginfix.loadurl(process.env.BaseUrl as string)
await loginfix.credential(data[0].Username, data[0].Password)
await loginfix.clickLogin()

//const objwp = new WelcomePage(page)
await wpfix.clickCRM()

//const objhp = new HomePage(page)
await hpfix.clickLeads()

//const objlp = new LeadPage(page)
await lpfix.clickCreateLead()

// const objclp = new CreateLeadPage(page)
await clpfix.fillMadatoryFields()
await clpfix.createLeadSubmitButton()

// const objvp = new ViewLeadPage(page)
await vpfix.verifyFirstName()


})

