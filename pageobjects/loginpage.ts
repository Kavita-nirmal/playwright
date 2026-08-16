import { expect, Expect,type Locator, type Page} from "@playwright/test";

export class qspLoginPage{

readonly page: Page
readonly emailTF: Locator
readonly pwdTf: Locator
readonly lgntn: Locator

    constructor(page :Page){

        this.page=page
        this.emailTF=page.getByPlaceholder('Enter your email')
        this.pwdTf=page.getByPlaceholder('Enter your password')
        this.lgntn=page.getByRole('button',{name:'Login'})

    }

    async navigation(url:string)
    {
        await this.page.goto(url)
    }

    async loginaction(email:string,pwd:string)
    {
        await expect(this.emailTF).toBeEditable()
        await this.emailTF.waitFor({state:'visible'})
        await this.emailTF.fill(email)
        await this.pwdTf.fill(pwd)
        await this.lgntn.click()

    }
    
    
}