export class PatientPrescription{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.viewPrescLink=page.locator('//a[@class="btn btn-default btn-sm btn-icon icon-left"]').first()
    }
    
}