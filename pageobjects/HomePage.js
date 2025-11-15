export class HomePage
{
    /**
     *  @param {import ('playwright').Page} page
     */
    constructor(page)
    {
        this.page=page
        this.dptbtn=page.locator('//span[text()="Patient"]')
        // this.addpat=page.locator('//button[contains(text(),"Add Patient")]')
        this.addpat=page.locator("//button[contains(text(),'Add Patient')]")
        this.nameTF=page.locator('//input[@type="text"]').nth(3)
        this.email=page.locator('//input[@type="email"]')
        this.password=page.locator('//input[@type="password"]')
        this.address= page.locator('//textarea[@name="address"]')
        this.phonetxt=page.locator('//input[@name="phone"]')
        this.sex=page.locator('//select[@name="sex"]')
        this.Bdate=page.locator('//input[@name="birth_date"]')
        this.Bdateclick=page.locator('//td[text()="14"]')
        this.bgroup=page.locator('//select[@name="blood_group"]')
        this.submit=page.locator('//input[@type="submit"]')
        this.logout=page.locator('//a[contains(text(),"Log Out ")]')

    }
    async patientdtl(pname,email1,ppwd,paddr,pphone)
    {
        await this.dptbtn.click()
        // await this.page.waitForTimeout(4000)
        await expect(this.addpat).toBeVisible()
        await this.addpat.click()
        await this.page.waitForTimeout(4000)
        await this.nameTF.fill(pname)
        await this.email.fill(email1)
        await this.password.fill(ppwd)
        await this.address.fill(paddr)
        await this.phonetxt.fill(pphone)
        await this.sex.selectOption("Female")
        await this.Bdate.click()
        await this.Bdateclick.click()
        await this.bgroup.selectOption("A+")
        await this.submit.click()
        await this.logout.click()

    }


}
