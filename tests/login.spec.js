import {test , expect} from '@playwright/test'
import { Login } from '../POM/Login.page'
import { HomePage } from '../pageobjects/HomePage'
import data from '../testdata/login.json'
test('Login Page',async({page})=>
{
     await page.goto(data.url)
   let lgn = new Login(page)
   await lgn.Logindtl(data.email,data.pwd)
  //  await page.waitForTimeout(5000)
   let homepge = new HomePage(page)
   await homepge.patientdtl(data.pname,data.email1,data.ppwd,data.paddr,data.pphone)
   await lgn.Logindtl(data.email1,data.ppwd)
   
}

)