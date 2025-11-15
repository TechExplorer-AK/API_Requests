import cdata from '../TestData/commondata.json'
export class AddAppointment{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
        this.addAppintTxt=page.locator("//h3[text()='Add Appointment']")
       this.dateTF=page.locator('//input[@class="form-control datepicker"]')
       this.datepicker=page.locator('//td[@class="day"]').nth(24)
       this.selectpatitnt=page.locator('//a[@class="select2-choice"]')
       this.selpatnt=page.locator('//input[@type="text"]').last()
       this.selOption=page.locator('//div[@class="select2-result-label"]')
       this.submitBtn=page.locator('//input[@class="btn btn-success"] ')
       this.patientText=page.locator(`//td[contains(text(),'${cdata.patient}')]`).first()
    }

    
}