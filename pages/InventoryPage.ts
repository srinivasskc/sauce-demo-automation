import { Page, Locator } from '@playwright/test'

export class InventoryPage {
    private readonly page: Page
    readonly productsTitle: Locator
    readonly productCards: Locator
    readonly productNames: Locator
    readonly productPrices: Locator
    readonly sortDropdown: Locator
    readonly cartIconButton: Locator

    constructor(page: Page) {
        this.page = page
        this.productsTitle = this.page.getByText("Products", { exact: true })
        this.productCards = this.page.getByTestId("inventory-item")
        this.productNames = this.page.getByTestId("inventory-item-name")
        this.productPrices = this.page.getByTestId("inventory-item-price")
        this.sortDropdown = this.page.getByRole("combobox", { name: "Sort products" })
        // Accessible name is "Cart, empty" or "Cart, N items"
        this.cartIconButton = this.page.getByRole("button", { name: /^Cart,/ })
    }

    // One product card, found by its name. Ex: productCard("Sauce Labs Backpack")
    private productCard(name: string): Locator {
        return this.productCards.filter({ hasText: name })
    }

    // Navigate to Product detail page.
    // Both the image and the title are "View details for <name>" buttons, so pick the title one.
    async openProduct(name: string): Promise<void> {
        await this.page.getByRole("button", { name: `View details for ${name}` }).last().click()
        // Wait until the detail page has rendered (the URL changes before the content does),
        // otherwise the next step may still see the inventory page.
        await this.page.getByRole("button", { name: "Back to products" }).waitFor()
    }

    async addToCart(name: string): Promise<void> {
        await this.productCard(name).getByRole("button", { name: "Add to cart" }).click()
    }

    async removeFromCart(name: string): Promise<void> {
        await this.productCard(name).getByRole("button", { name: "Remove" }).click()
    }

    // The button on the card for this product (text is "Add to cart" or "Remove").
    cardActionButton(name: string): Locator {
        return this.productCard(name).getByRole("button", { name: /Add to cart|Remove/ })
    }

    // Ex: sortBy("Price (low to high)")
    async sortBy(option: string): Promise<void> {
        await this.sortDropdown.selectOption({ label: option })
    }

    async getProductNames(): Promise<string[]> {
        return await this.productNames.allInnerTexts()
    }

    // Prices as numbers. "$29.99" -> 29.99
    async getProductPrices(): Promise<number[]> {
        const texts = await this.productPrices.allInnerTexts()
        return texts.map(t => parseFloat(t.replace("$", "")))
        // need to learn this.
    }

    async clickCartIconButton(): Promise<void> {
        await this.cartIconButton.click()
    }
}
