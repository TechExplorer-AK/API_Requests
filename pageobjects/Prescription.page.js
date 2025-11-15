export class Prescription{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.addPresc=page.getByRole('button',{name:'Add Prescription'})
    }
    
}