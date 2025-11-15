import {test,expect} from '@playwright/test'
import cdata from '../TestData/commondata.json'
import { readMultipleData } from '../Utility/ReadDataFromExcel'
import { Login } from '../pageobjects/Login.page'
import { Home } from '../pageobjects/Home.page'
import { AppointmentList } from '../pageobjects/AppintmentList.page'
import { AddAppointment } from '../pageobjects/AddAppointment.page'
test('test1',async({page})=>{
  let lp=new Login(page)
  await page.goto(cdata.url)
  await lp.login(cdata.username,cdata.password)

  await expect(page,"Home Page displayed").toHaveURL(cdata.homeUrl)
  
  await page.waitForTimeout(3000)
  let hp=new Home(page)
  let al=new AppointmentList(page)
  await page.waitForTimeout(4000)
  await hp.appintmentLink.click()
  await hp.appointListLink.click()
  await al.addAppointBtn.click()
 
//   let expTxt=aa.addAppintTxt.textContent()
   await page.waitForTimeout(4000)
 let aa=new AddAppointment(page)
 await aa.dateTF.click()
 await aa.datepicker.click()
 await aa.addAppintTxt.click()
 
   await page.waitForTimeout(3000)
   await aa.selectpatitnt.click()
   await aa.selpatnt.fill('Ravi')
   await page.waitForTimeout(2000)
   await aa.selOption.click()

   await aa.submitBtn.click()
//    await page.waitForTimeout(4000)
   await expect(aa.patientText,"Patient added succesfully").toContainText(cdata.patient)
   await hp.logoutLink.click()
   await lp.login(cdata.pUsername,cdata.pPwd)
   await page.waitForTimeout(3000)
})