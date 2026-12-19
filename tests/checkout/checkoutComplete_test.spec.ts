import {test , expect } from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { InventoryPage } from '../../pages/InventoryPage'
import { InventoryItemDetailPage } from '../../pages/InventoryItemDetailPage'
import { CartPage } from '../../pages/CartPage'
import { CheckoutOnePage } from '../../pages/CheckoutOnePage'
import { CheckoutTwoPage } from '../../pages/CheckoutTwoPage'
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage'
import users from '../../data/users.json' with {type: "json"}
import constants from '../../data/constants.json' with {type: "json"}
import checkout from '../../data/checkout.json' with {type : "json"}

let loginPage : LoginPage
let inventoryPage : InventoryPage
let inventoryItemDetailPage : InventoryItemDetailPage
let cartPage : CartPage
let checkoutOnePage : CheckoutOnePage
let checkoutTwoPage : CheckoutTwoPage
let checkoutCompletePage : CheckoutCompletePage

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    inventoryItemDetailPage = new InventoryItemDetailPage(page)
    cartPage = new CartPage(page)
    checkoutOnePage = new CheckoutOnePage(page)
    checkoutTwoPage = new CheckoutTwoPage(page)
    checkoutCompletePage = new CheckoutCompletePage(page)

    await loginPage.goto()
    await loginPage.login(users.standard_user.username, users.standard_user.password)
    await inventoryPage.openProduct(constants.texts['product_Sauce Labs Onesie'])
    await inventoryItemDetailPage.clickAddToCart()
    await inventoryItemDetailPage.clickCartCount()
    await cartPage.clickCheckoutButton()
    await checkoutOnePage.fillCheckoutTextBoxInfo(checkout.customer.firstName, checkout.customer.lastName, checkout.customer.zipCode)
    await checkoutOnePage.clickContinueButton()
    await checkoutTwoPage.clickCheckoutPageTwoFinishButton()
})

// Test 1: Confirmation Message
test("Check the confirmation message", async({page})=>{
    await expect(page).toHaveURL(/checkout-complete\.html/)
    await expect(checkoutCompletePage.checkoutCompleteTitle).toHaveText(constants.texts.checkout_page_complete_title)
    await expect(checkoutCompletePage.checkoutCompleteHeader)
    await expect(checkoutCompletePage.checkoutCompleteText).toHaveText(constants.texts.checkout_complete_page_text)
})

test("Verify Cart is Empty", async() => {
    await expect(checkoutCompletePage.checkoutCompleteCartIconButton).toHaveAccessibleName("Cart, empty")
})

// Test 2: Click Back Home Button
test("Click Back Home Button from Complete Page", async({page}) => {
    await checkoutCompletePage.clickCheckoutCompleteBackHomeButton()
    await expect(page).toHaveURL(/inventory\.html/)
})

test("Click Generate PDF Order button on Complete Page", async() => {
    await checkoutCompletePage.clickCheckoutCompleteGeneratePdf()
})

/* Pending to learn
test("Generate PDF order downloads a PDF", async () => {
    const downloadPromise = page.waitForEvent("download")
    await checkoutCompletePage.clickCheckoutCompleteGeneratePdf()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toMatch(/^swag-labs-order-.*\.pdf$/)
})
*/

