export class ViewPrescription{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.viewPatientTxt=page.locator('//td[@valign="top"]').first()
    }
    
}