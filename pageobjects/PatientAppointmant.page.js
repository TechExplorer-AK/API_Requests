export class PatientAppointment{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.applyAppoBtn=page.getByRole('button',{name:'Apply For Appointment'})
    }
    
}