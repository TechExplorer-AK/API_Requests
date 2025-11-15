
export class AddPrescription{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.selCalendar=page.getByPlaceholder('date here')
       this.actualDate=page.locator('//th[@class="datepicker-switch"]').first()
       this.selDay=page.locator('//td[@class="day"]')
       this.nextLink=page.locator('//th[@class="next"]').first()
       this.patientDD=page.locator('//a[contains(@class,"choice")]').last()
       this.ddTF=page.locator('//input[@type="text"]').last()
       this.selOption=page.locator('//div[contains(@class,"result-label")]')
       this.addPrescTxt=page.locator("//h3[text()='Add Prescription']")
       this.submitBtn=page.locator('//input[@class="btn btn-success"] ')
       this.infoText=page.locator('//div[@class="toast-message"]')

    }
    
}