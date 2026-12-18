import { Page, Locator } from '@playwright/test'

export class CartPage {
    private readonly page: Page
    readonly cartPageTitle : Locator
    readonly cartItems : Locator
    readonly cartItemName : Locator
    readonly cartItemDescription : Locator
    readonly cartItemPrice : Locator
    readonly cartContinueShoppingButton : Locator
    readonly cartItemRemoveButton : Locator
    readonly cartCheckoutButton: Locator
    readonly cartIconButton : Locator

    constructor(page: Page) {
        this.page = page
        this.cartPageTitle = this.page.getByTestId("title")
        this.cartItems = this.page.getByTestId("inventory-item")
        this.cartItemName = this.page.getByTestId("inventory-item-name")
        this.cartItemDescription = this.page.getByTestId("inventory-item-desc")
        this.cartItemPrice = this.page.getByTestId("inventory-item-price")
        this.cartItemRemoveButton = this.page.getByRole("button", {name: "Remove"})
        this.cartContinueShoppingButton = this.page.getByRole("button", {name: "Continue Shopping"})
        this.cartIconButton = this.page.getByTestId("shopping-cart-link")
        this.cartCheckoutButton = this.page.getByRole("button", { name: "Checkout" })
    }

    async clickContinueShoppingButton() {
        await this.cartContinueShoppingButton.click()
    }

    async clickCartIconButton(){
        await this.cartIconButton.click()
    }

    async clickCheckoutButton(): Promise<void> {
        await this.cartCheckoutButton.click()
    }
}
