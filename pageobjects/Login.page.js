export class Login{
    /**
     * 
     * @param {import('playwright').Page} page 
     */
    constructor(page){
       this.emailTF=page.locator('#email')
       this.pwdTF=page.locator('#password')
       this.btn=page.getByRole('button',{name:'Login'})
    }
    async login(username,pwd){
        await this.emailTF.fill(username)
        await this.pwdTF.fill(pwd)
        await this.btn.click()
    }
}