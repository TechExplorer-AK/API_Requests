export class Home{
    /**
     * @param {import ('playwright').Page} page
     */
    constructor(page){
        this.categoriesDD=page.locator('//a[@class="dropdown-toggle primaryMenuHover nav-link cursorPointer nav-link"]')
        this.electronicsAppLink=page.locator('//button[@class="categoryItemHover text-left primaryMenuHover  btn btn-link"]').nth(5)
        this.popup=page.getByRole('button',{name:'No thanks'})
        this.searchTF=page.getByPlaceholder('Search By')
        this.suggestionLink=page.locator('//div[@class="suggestion"]')
        
    }
}