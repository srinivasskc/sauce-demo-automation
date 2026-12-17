import { Page, Locator } from '@playwright/test'

export class CartPage {
    private readonly page: Page
    readonly checkoutButton: Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutButton = this.page.getByRole("button", { name: "Checkout" })
    }

    async clickCheckoutButton(): Promise<void> {
        await this.checkoutButton.click()
    }
}
