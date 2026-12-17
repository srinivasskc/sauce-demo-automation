import { Page, Locator } from '@playwright/test'

export class InventoryItemDetailPage {
    private readonly page: Page
    readonly backToProductsButton : Locator
    readonly inventoryDetailsItem : Locator
    readonly inventoryDetailsItemImage : Locator
    readonly inventoryDetailsItemName : Locator
    readonly inventoryDetailsItemDesc : Locator
    readonly inventoryDetailsItemPrice : Locator
    readonly addToCartButton: Locator
    readonly removeFromCartButton: Locator
    readonly cartIconButton: Locator

    constructor(page: Page) {
        this.page = page
        this.backToProductsButton = this.page.getByRole("button", {name: "Back to products"})
        this.inventoryDetailsItem = this.page.getByTestId("inventory-item")
        this.inventoryDetailsItemImage = this.page.locator(".inventory_details_img_container img")
        this.inventoryDetailsItemName = this.page.getByTestId("inventory-item-name")
        this.inventoryDetailsItemDesc = this.page.getByTestId("inventory-item-desc")
        this.inventoryDetailsItemPrice = this.page.getByTestId("inventory-item-price")
        this.addToCartButton = this.page.getByRole("button", { name: "Add to cart" })
        this.removeFromCartButton = this.page.getByRole("button", {name: "Remove"})
        // Accessible name is "Cart, empty" or "Cart, N items"
        this.cartIconButton = this.page.getByRole("button", { name: /^Cart,/ })
    }

    // Methods: AddItemToCart, RemoveItemFromCart, ClickCartIconButton, ClickBackToProductsButton

    async clickAddToCart(): Promise<void> {
        await this.addToCartButton.click()
    }

    async clickRemoveFromCart(): Promise<void> {
        await this.removeFromCartButton.click()
    }

    async clickCartCount(): Promise<void> {
        await this.cartIconButton.click()
    }

    async clickBackToProducts(): Promise<void> {
        await this.backToProductsButton.click()
    }
}
