import { Page, Locator } from '@playwright/test'

export class CheckoutCompletePage {
    private readonly page: Page
    readonly generatePdf: Locator

    constructor(page: Page) {
        this.page = page
        this.generatePdf = this.page.getByRole("button", { name: "Generate PDF order" })
    }

    async clickGeneratePdf(): Promise<void> {
        await this.generatePdf.click()
    }
}
