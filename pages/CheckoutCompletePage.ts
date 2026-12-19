import { Page, Locator } from '@playwright/test'

export class CheckoutCompletePage {
    private readonly page: Page
    readonly checkoutCompleteTitle : Locator
    readonly checkoutCompleteHeader : Locator
    readonly checkoutCompleteText : Locator
    readonly checkoutCompleteCartIconButton : Locator
    readonly checkoutCompleteBackHomeButton : Locator
    readonly checkoutCompleteGeneratePdfButton: Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutCompleteTitle = this.page.getByTestId("title")
        this.checkoutCompleteHeader = this.page.getByRole("heading", {name: "Thank you for your order!"})
        this.checkoutCompleteText = this.page.getByTestId("complete-text")
        this.checkoutCompleteCartIconButton = this.page.getByRole("button", {name: "Cart, empty"})
        this.checkoutCompleteBackHomeButton = this.page.getByRole("button", {name: "Back Home"})
        this.checkoutCompleteGeneratePdfButton = this.page.getByRole("button", { name: "Generate PDF order" })
    }

    async clickCheckoutCompleteGeneratePdf(): Promise<void> {
        await this.checkoutCompleteGeneratePdfButton.click()
    }

    async clickCheckoutCompleteBackHomeButton(): Promise<void> {
        await this.checkoutCompleteBackHomeButton.click()
    }
}
