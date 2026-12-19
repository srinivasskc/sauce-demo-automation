import { Page, Locator } from '@playwright/test'

export class CheckoutOnePage {
    private readonly page: Page
    readonly checkoutTitle : Locator
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly zipCodeInput: Locator
    readonly continueButton: Locator
    readonly cancelButton : Locator
    readonly errorMessage: Locator
    readonly errorMsgCloseButton : Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutTitle = this.page.getByTestId("title")
        this.firstNameInput = this.page.getByRole("textbox", { name: "First Name" })
        this.lastNameInput = this.page.getByRole("textbox", { name: "Last Name" })
        this.zipCodeInput = this.page.getByRole("textbox", { name: "Zip/Postal Code" })
        this.continueButton = this.page.getByRole("button", { name: "Continue" })
        this.cancelButton = this.page.getByRole("button",{name: "Cancel"})
        this.errorMessage = this.page.getByTestId("error")
        this.errorMsgCloseButton = this.page.getByTestId("error-button")
    }

    // User input from tests.
    async fillCheckoutTextBoxInfo(firstName: string, lastName: string, zipCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName)
        await this.lastNameInput.fill(lastName)
        await this.zipCodeInput.fill(zipCode)
    }

    async fillOnlyFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill(firstName)
    }

    async fillOnlyLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName)
    }

    async fillOnlyZipCode(zipCode: string): Promise<void> {
        await this.zipCodeInput.fill(zipCode)
    }

    async fillOnlyFirstNameLastName(firstName: string,lastName: string): Promise<void> {
        await this.firstNameInput.fill(firstName),
        await this.lastNameInput.fill(lastName)
    }

    async clickContinueButton(): Promise<void> {
        await this.continueButton.click()
    }

    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click()
    }

    async clickErrorMessageCloseIcon(): Promise<void> {
        await this.errorMsgCloseButton.click()
    }

}
