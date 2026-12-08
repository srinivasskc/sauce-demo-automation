import {Page, Locator} from '@playwright/test'

export class LoginPage{
    readonly page: Page
    readonly baseURL: string | undefined

    constructor(page: Page){
        this.page = page,
        this.baseURL = process.env.BASE_URL        
    }

    async goto(){
        console.log(`Opening the Base URL: ${this.baseURL}`)
        await this.page.goto(this.baseURL || "/")
        console.log("Landing page successfully opened")
    }
}