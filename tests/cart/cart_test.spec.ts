import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { InventoryPage } from '../../pages/InventoryPage'
import { InventoryItemDetailPage } from '../../pages/InventoryItemDetailPage'
import { CartPage } from '../../pages/CartPage'
import { CheckoutOnePage } from '../../pages/CheckoutOnePage'
import users from "../../data/users.json" with {type: "json"}
import constants from '../../data/constants.json' with {type : "json"}

// Variable Declaration for Classes
let loginPage: LoginPage
let inventoryPage: InventoryPage
let inventoryItemDetailPage : InventoryItemDetailPage
let cartPage : CartPage
let checkoutPageOne : CheckoutOnePage

test.beforeEach(async({page})=>{
    //Object Instantiation
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    inventoryItemDetailPage = new InventoryItemDetailPage(page)
    cartPage = new CartPage(page)
    checkoutPageOne = new CheckoutOnePage(page)

    await loginPage.goto()
    await loginPage.login(users.standard_user.username, users.standard_user.password)
    await inventoryPage.openProduct(constants.texts['product_Sauce Labs Onesie'])
    await inventoryItemDetailPage.clickAddToCart()
    await inventoryItemDetailPage.clickCartCount()
})

// Test1: Verify Cart Page has product and Product Price 
test("Verify Cart Page Details", async() => {
    await expect(cartPage.cartPageTitle).toHaveText(constants.texts.cart_page)
    await expect(cartPage.cartItemName).toHaveText(constants.texts['product_Sauce Labs Onesie'])
    await expect(cartPage.cartItemPrice).toHaveText(constants.texts['product_Sauce Labs Onesie_price'])
    await expect(cartPage.cartIconButton).toHaveAccessibleName("Cart, 1 items")
})

test("Verify the Continue Shopping Button", async() => {
    await cartPage.clickContinueShoppingButton()
    await expect(inventoryPage.productsTitle).toHaveText(constants.texts.products)
    //await inventoryPage.clickCartIconButton()
})

test("Verify Checkout Items from Cart", async({page}) => {
    await expect(cartPage.cartCheckoutButton).toBeVisible()
    await cartPage.clickCheckoutButton()
    await expect(checkoutPageOne.checkoutTitle).toHaveText(constants.texts.checkout_page_one_title)
    await expect(page).toHaveURL(/checkout-step-one\.html/)
})




