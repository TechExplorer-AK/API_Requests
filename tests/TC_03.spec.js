import {test,expect} from '@playwright/test'
import cdata from '../TestData/commondata.json'
import {Login} from '../pageobjects/Login.page'
import { PatientHome } from '../pageobjects/PatientHome.page'
import { PatientAppointment } from '../pageobjects/PatientAppointmant.page'
import { getDateFromCalendar } from '../Utility/GetDateFromCalendar'
import { AddPrescription } from '../pageobjects/AddPrescription.page'
import { ApplyForAppoint } from '../pageobjects/ApplyForAppoint.page'
test('test1',async({page})=>{
   let ph=new PatientHome(page)
   let lp=new Login(page)
   let pa=new PatientAppointment(page)
   let ap=new AddPrescription(page)
   let afa=new ApplyForAppoint(page)
   await page.goto(cdata.url)
   await lp.login(cdata.pUsername,cdata.pPwd)
   await page.waitForTimeout(3000)
   await ph.appintmentLink.click()
   await ph.appointListLink.click()
   await page.waitForTimeout(3000)
   await pa.applyAppoBtn.click()
   await ap.selCalendar.click()
   await getDateFromCalendar(cdata.expDate,ap.actualDate,ap.selDay.nth(cdata.day+3),ap.nextLink)
    await page.waitForTimeout(3000)
    await afa.applyForAppoTxt.click()
   await ap.patientDD.click()
   
   await ap.ddTF.fill(cdata.doctor)
   await ap.selOption.click()
   await page.waitForTimeout(3000)
   await ap.submitBtn.click()

})