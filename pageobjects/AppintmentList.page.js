export class AppointmentList{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.addAppointBtn=page.locator("//button[contains(text(),'Add Appointment')]")
       
    }
    
}