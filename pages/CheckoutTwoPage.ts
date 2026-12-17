import { Page, Locator } from '@playwright/test'

export class CheckoutTwoPage {
    private readonly page: Page
    readonly finishButton: Locator

    constructor(page: Page) {
        this.page = page
        this.finishButton = this.page.getByRole("button", { name: "Finish" })
    }

    itemByName(name: string): Locator {
        return this.page.getByText(name, { exact: true })
    }

    totalText(total: string): Locator {
        return this.page.getByText(total, { exact: false })
    }

    async clickFinishButton(): Promise<void> {
        await this.finishButton.click()
    }
}
