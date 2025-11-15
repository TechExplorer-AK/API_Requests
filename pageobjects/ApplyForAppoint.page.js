export class ApplyForAppoint{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.applyForAppoTxt=page.locator('//h3[text()="Apply For Appointment"]')
    }
    
}