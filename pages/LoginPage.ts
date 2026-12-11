import { Page, Locator } from '@playwright/test'

export class LoginPage {
    private readonly page: Page
    readonly baseURL: string | undefined
    private readonly usernameInput: Locator
    private readonly passwordInput: Locator
    private readonly loginButton: Locator
    readonly errorMessage: Locator

    constructor(page: Page) {
        this.page = page
        this.baseURL = process.env.BASE_URL
        this.usernameInput = this.page.getByRole("textbox", { name: "Username" })
        this.passwordInput = this.page.getByRole("textbox", { name: "Password" })
        this.loginButton = this.page.getByRole("button", { name: "Login" })
        this.errorMessage = this.page.getByTestId("error")
    }

    async goto(): Promise<void> {
        console.log(`Opening the Base URL: ${this.baseURL}`)
        await this.page.goto(this.baseURL || "/")
        console.log("Landing page successfully opened")
    }

    async login(username: string, password: string) : Promise<void> {
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }

    async getErrorMessage() : Promise<string> {
        return await this.errorMessage.innerText()
    }
}