import {test, expect} from '@playwright/test'
import { LoginPage}  from '../../pages/LoginPage'
import { InventoryPage } from '../../pages/InventoryPage'
import { InventoryItemDetailPage } from '../../pages/InventoryItemDetailPage'
import users from '../../data/users.json' with { type: 'json' }
import constants from '../../data/constants.json' with {type : "json"}

let loginPage : LoginPage
let inventoryPage : InventoryPage
let inventoryDetailPage : InventoryItemDetailPage

// Runs before every test: create page objects, open the site, log in.
test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    inventoryDetailPage = new InventoryItemDetailPage(page)

    await loginPage.goto()
    await loginPage.login(users.standard_user.username, users.standard_user.password)
    await expect(inventoryPage.productsTitle).toBeVisible()

    await inventoryPage.openProduct(constants.texts['product_Sauce Labs Bike Light'])
})

// Test 1: Product details page is displayed
test("Verify Product Details Page is displayed", async()=>{
    await expect(inventoryDetailPage.inventoryDetailsItemName).toHaveText(constants.texts['product_Sauce Labs Bike Light'])
    await expect(inventoryDetailPage.inventoryDetailsItemPrice).toHaveText(constants.texts['product_Sauce Labs Bike Light_price'])
    await expect(inventoryDetailPage.inventoryDetailsItemImage).toBeVisible()
})

// Test 2: Add and remove product from Cart
test("Add and remove item from detail page", async() => {
    await inventoryDetailPage.clickAddToCart()
    await expect(inventoryDetailPage.cartIconButton).toHaveAccessibleName("Cart, 1 items")
    await inventoryDetailPage.clickRemoveFromCart()
    await expect(inventoryDetailPage.cartIconButton).toHaveAccessibleName("Cart, empty")
})

// Test 3: Back to Products Page
test("Navigate back to products page", async({page})=>{
    await inventoryDetailPage.clickBackToProducts()
    await expect(inventoryPage.productsTitle).toHaveText(constants.texts.products)
    await expect(page).toHaveURL(`${constants.url.base}${constants.url.inventory}`)
})