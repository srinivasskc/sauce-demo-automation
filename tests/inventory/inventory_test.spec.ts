import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { InventoryPage } from '../../pages/InventoryPage'
import users from '../../data/users.json' with { type: 'json' }
import constants from '../../data/constants.json' with { type: 'json' }

let loginPage: LoginPage
let inventoryPage: InventoryPage

// Runs before every test: create page objects, open the site, log in.
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)

    await loginPage.goto()
    await loginPage.login(users.standard_user.username, users.standard_user.password)
    await expect(inventoryPage.productsTitle).toBeVisible()
})

test("Inventory page loads with 6 products @smoke", async ({ page }) => {
    await expect(page).toHaveURL(`${constants.url.base}${constants.url.inventory}`)
    await expect(inventoryPage.productCards).toHaveCount(6)
})

test("Navigate to product detail page", async ({ page }) => {
    await inventoryPage.openProduct(`${constants.texts['product_Sauce Labs Bike Light']}`)
    await expect(page).toHaveURL(/inventory-item\.html\?id=0/)
})

test("Add a product to the cart @smoke", async () => {
    await expect(inventoryPage.cartIconButton).toHaveAccessibleName("Cart, empty")

    await inventoryPage.addToCart(`${constants.texts['product_Sauce Labs Bike Light']}`)

    await expect(inventoryPage.cartIconButton).toHaveAccessibleName("Cart, 1 items")
    await expect(inventoryPage.cardActionButton(`${constants.texts['product_Sauce Labs Bike Light']}`)).toHaveText("Remove")
})

test("Remove a product from the cart", async () => {
    await inventoryPage.addToCart(`${constants.texts['product_Sauce Labs Bike Light']}`)
    await inventoryPage.removeFromCart(`${constants.texts['product_Sauce Labs Bike Light']}`)

    await expect(inventoryPage.cartIconButton).toHaveAccessibleName("Cart, empty")
    await expect(inventoryPage.cardActionButton(`${constants.texts['product_Sauce Labs Bike Light']}`)).toHaveText("Add to cart")
})

test("Add multiple products updates the cart count", async () => {
    await inventoryPage.addToCart(`${constants.texts['product_Sauce Labs Bike Light']}`)
    await inventoryPage.addToCart(`${constants.texts['product_Sauce Labs Onesie']}`)

    await expect(inventoryPage.cartIconButton).toHaveAccessibleName("Cart, 2 items")
})

// test("Sort by price low to high", async () => {
//     await inventoryPage.sortBy("Price (low to high)")

//     const prices = await inventoryPage.getProductPrices()
//     expect(prices).toEqual([...prices].sort((a, b) => a - b))
// })

// test("Sort by name Z to A", async () => {
//     await inventoryPage.sortBy("Name (Z to A)")

//     const names = await inventoryPage.getProductNames()
//     expect(names).toEqual([...names].sort().reverse())
// })

test("Open cart from inventory page", async ({ page }) => {
    await inventoryPage.addToCart(`${constants.texts['product_Sauce Labs Bike Light']}`)
    await inventoryPage.clickCartIconButton()

    await expect(page).toHaveURL(/cart\.html/)
})
