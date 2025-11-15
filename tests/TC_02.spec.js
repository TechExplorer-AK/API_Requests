import {test,expect} from '@playwright/test'
import cdata from '../TestData/commondata.json'
import {Home} from '../pageobjects/Home.page'
import {Login} from '../pageobjects/Login.page'
import { Prescription } from '../pageobjects/Prescription.page'
import { AddPrescription } from '../pageobjects/AddPrescription.page'
import { getDateFromCalendar } from '../Utility/GetDateFromCalendar'
import { PatientPrescription } from '../pageobjects/PatientPrescription.page'
import { ViewPrescription } from '../pageobjects/ViewPrescription.page'
test('test1',async({page})=>{
   let hp=new Home(page)
   let lp=new Login(page)
   let pp=new Prescription(page)
   let ap=new AddPrescription(page)
   let ppres=new PatientPrescription(page)
   let vp=new ViewPrescription(page)
   await page.goto(cdata.url)
   await lp.login(cdata.username,cdata.password)
   await hp.prescriptionLink.click()
   await pp.addPresc.waitFor() 
   await pp.addPresc.click()
   await ap.selCalendar.click()
   
   await getDateFromCalendar(cdata.expDate,ap.actualDate,ap.selDay.nth(cdata.day),ap.nextLink)
   await ap.addPrescTxt.click()
   await ap.patientDD.click()
   
   await ap.ddTF.fill(cdata.patient)
   await ap.selOption.click()
   await page.waitForTimeout(3000)
   await ap.submitBtn.click()
   await page.waitForTimeout(1000)
   await expect(ap.infoText).toContainText('Prescription Info Saved Successfuly')
   await hp.logoutLink.click()
   await lp.login(cdata.pUsername,cdata.pPwd)
   await hp.prescriptionLink.click()
   await ppres.viewPrescLink.click()

   await expect(vp.viewPatientTxt).toContainText('Ravi Kumar')

})