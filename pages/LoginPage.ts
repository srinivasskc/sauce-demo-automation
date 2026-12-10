import { Page, Locator } from '@playwright/test'

export class LoginPage {
    readonly page: Page
    readonly baseURL: string | undefined
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator

    constructor(page: Page) {
        this.page = page
        this.baseURL = process.env.BASE_URL
        this.usernameInput = this.page.getByRole("textbox", { name: "Username" })
        this.passwordInput = this.page.getByRole("textbox", { name: "Password" })
        this.loginButton = this.page.getByRole("button", { name: "Login" })
    }

    async goto() {
        console.log(`Opening the Base URL: ${this.baseURL}`)
        await this.page.goto(this.baseURL || "/")
        console.log("Landing page successfully opened")
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }
}