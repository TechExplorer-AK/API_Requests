export class PatientHome{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
    this.appintmentLink=page.locator('//li[contains(@class,"root-level has-sub")]/a')
       this.appointListLink=page.locator("//span[text()='Appointment List']")
      this.logoutLink=page.locator("//a[contains(text(),'Log Out')]")
      this.prescriptionLink=page.locator("//span[text()='Prescription']")
    }
    
}