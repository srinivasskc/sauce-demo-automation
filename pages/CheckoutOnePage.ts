import { Page, Locator } from '@playwright/test'

export class CheckoutOnePage {
    private readonly page: Page
    readonly checkoutTitle : Locator
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly zipCodeInput: Locator
    readonly continueButton: Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutTitle = this.page.getByTestId("title")
        this.firstNameInput = this.page.getByRole("textbox", { name: "First Name" })
        this.lastNameInput = this.page.getByRole("textbox", { name: "Last Name" })
        this.zipCodeInput = this.page.getByRole("textbox", { name: "Zip/Postal Code" })
        this.continueButton = this.page.getByRole("button", { name: "Continue" })
    }

    // User input from tests.
    async fillCheckoutInfo(firstName: string, lastName: string, zipCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName)
        await this.lastNameInput.fill(lastName)
        await this.zipCodeInput.fill(zipCode)
    }

    async clickContinue(): Promise<void> {
        await this.continueButton.click()
    }

    /*
    async checkoutPageOne(firstName: string, lastName: string, zipCode: string): Promise<void> {
        await this.fillCheckoutInfo(firstName, lastName, zipCode)
        await this.clickContinue()
    }
    */
}
