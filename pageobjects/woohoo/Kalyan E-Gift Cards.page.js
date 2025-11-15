export class KalyanEGiftCards{
    /**
     * @param {import ('playwright').Page} page
     */
    constructor(page){
        this.alllocators=page.locator('//span[@class="sitePrimaryColor"] | //div[@class="cardDesc"]').all()

        
    }
}