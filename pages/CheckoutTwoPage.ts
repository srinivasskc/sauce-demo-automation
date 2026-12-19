import { Page, Locator } from '@playwright/test'

export class CheckoutTwoPage {
    private readonly page: Page
    readonly checkoutPageTwoTitle: Locator
    readonly checkoutPageTwoCartItem :Locator
    readonly checkoutPageTwoCartItemName : Locator
    readonly checkoutPageTwoCartItemPrice : Locator
    readonly checkoutPageTwoPaymentInfoValue : Locator
    readonly checkoutPageTwoShippingInfoValue : Locator
    readonly checkoutPageTwoSubTotalValue : Locator
    readonly checkoutPageTwoTaxLabel : Locator
    readonly checkoutPageTwoTotalLabel : Locator
    readonly checkoutPageTwoCancelButton : Locator
    readonly checkoutPageTwoFinishButton: Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutPageTwoTitle = this.page.getByTestId("title")
        this.checkoutPageTwoCartItem = this.page.getByTestId("inventory-item")
        this.checkoutPageTwoCartItemName = this.page.getByTestId("inventory-item-name")
        this.checkoutPageTwoCartItemPrice = this.page.getByTestId("inventory-item-price")
        this.checkoutPageTwoPaymentInfoValue = this.page.getByTestId("payment-info-value")
        this.checkoutPageTwoShippingInfoValue = this.page.getByTestId("shipping-info-value")
        this.checkoutPageTwoSubTotalValue = this.page.getByTestId("subtotal-label")
        this.checkoutPageTwoTaxLabel = this.page.getByTestId("tax-label")
        this.checkoutPageTwoTotalLabel = this.page.getByTestId("total-label")
        this.checkoutPageTwoCancelButton = this.page.getByRole("button", {name: "Cancel"})
        this.checkoutPageTwoFinishButton = this.page.getByRole("button", { name: "Finish" })
    }

    itemByName(name: string): Locator {
        return this.page.getByText(name, { exact: true })
    }

    totalText(total: string): Locator {
        return this.page.getByText(total, { exact: false })
    }

    async clickCheckoutPageTwoCancelButton(): Promise<void> {
        await this.checkoutPageTwoCancelButton.click()
    }

    async clickCheckoutPageTwoFinishButton(): Promise<void> {
        await this.checkoutPageTwoFinishButton.click()
    }
}
