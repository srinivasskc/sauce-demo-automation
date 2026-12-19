import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { InventoryPage } from '../../pages/InventoryPage'
import { InventoryItemDetailPage } from '../../pages/InventoryItemDetailPage'
import { CartPage } from '../../pages/CartPage'
import { CheckoutOnePage } from '../../pages/CheckoutOnePage'
import { CheckoutTwoPage } from '../../pages/CheckoutTwoPage'
import users from '../../data/users.json' with {type : "json"}
import constants from '../../data/constants.json' with {type : "json"}
import checkout from '../../data/checkout.json' with {type: "json"}

let loginPage : LoginPage
let inventoryPage : InventoryPage
let inventoryDetailPage : InventoryItemDetailPage
let cartPage : CartPage
let checkoutOnePage : CheckoutOnePage
let checkoutTwoPage : CheckoutTwoPage

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    inventoryDetailPage = new InventoryItemDetailPage(page)
    cartPage = new CartPage(page)
    checkoutOnePage = new CheckoutOnePage(page)
    checkoutTwoPage = new CheckoutTwoPage(page)

    await loginPage.goto()
    await loginPage.login(users.standard_user.username,users.standard_user.password)
    await inventoryPage.openProduct(constants.texts['product_Sauce Labs Onesie'])
    await inventoryDetailPage.clickAddToCart()
    await inventoryDetailPage.clickCartCount()
    await cartPage.clickCheckoutButton()
})

// Verify the Checkout Page One Contents - Title, Elements, URL.
test("Verify checkout page one has elements", async({page})=>{
    await expect(checkoutOnePage.checkoutTitle).toHaveText(constants.texts.checkout_page_one_title)
    await expect(checkoutOnePage.firstNameInput).toBeVisible()
    await expect(checkoutOnePage.lastNameInput).toBeVisible()
    await expect(checkoutOnePage.zipCodeInput).toBeVisible()
    await expect(checkoutOnePage.continueButton).toBeVisible()
    await expect(checkoutOnePage.cancelButton).toBeVisible()
    await expect(page).toHaveURL(/checkout-step-one\.html/)
})

// Verify filling out the form and click continue
test("Verify filling out the form and continue", async({page})=> {
    await checkoutOnePage.fillCheckoutTextBoxInfo(checkout.customer.firstName, checkout.customer.lastName,checkout.customer.zipCode)
    await checkoutOnePage.clickContinueButton()
    await expect(page).toHaveURL(/checkout-step-two\.html/)
    await expect(checkoutTwoPage.checkoutPageTwoTitle).toHaveText(constants.texts.checkout_page_two_title)
    
})


// Verify filling out firstname and click continue
test("Enter only first name and click continue", async()=>{
    await checkoutOnePage.fillOnlyFirstName(checkout.customer.firstName)
    await checkoutOnePage.clickContinueButton()
    await expect(checkoutOnePage.errorMessage).toHaveText(constants.texts.checkout_error_lastname)
})


// Verify filling out lastname and click continue
test("Enter only last name and click continue", async()=>{
    await checkoutOnePage.fillOnlyLastName(checkout.customer.lastName)
    await checkoutOnePage.clickContinueButton()
    await expect(checkoutOnePage.errorMessage).toHaveText(constants.texts.checkout_error_firstname)
})

// Verify filling out zipcode and click continue
test("Enter only firstname, lastname and click continue", async()=>{
    await checkoutOnePage.fillOnlyFirstNameLastName(checkout.customer.firstName, checkout.customer.lastName)
    await checkoutOnePage.clickContinueButton()
    await expect(checkoutOnePage.errorMessage).toHaveText(constants.texts.checkout_error_postalcode)
})

// verify cancel button
test("Verify after error on page, clicking on cancel button", async({page}) => {
    await checkoutOnePage.fillOnlyZipCode(checkout.customer.zipCode)
    await checkoutOnePage.clickCancelButton()
    await expect(page).toHaveURL(/cart\.html/)
})

// Verify after error - click on dismiss button, and verify error message is not there
test("Verify Error message is dismissed after click on close icon", async()=>{
    await checkoutOnePage.fillOnlyZipCode(checkout.customer.zipCode)
    await checkoutOnePage.clickContinueButton()
    await expect(checkoutOnePage.errorMessage).toHaveText(constants.texts.checkout_error_firstname)
    await checkoutOnePage.clickErrorMessageCloseIcon()
    await expect(checkoutOnePage.errorMessage).not.toBeVisible()
})

// Verify after the error message, the firstname value is still there.
test("Verify firstname value is stable even after error message", async() => {
    await checkoutOnePage.fillOnlyFirstName(checkout.customer.firstName)
    await checkoutOnePage.clickContinueButton()
    await expect(checkoutOnePage.errorMessage).toHaveText(constants.texts.checkout_error_lastname)
    await expect(checkoutOnePage.firstNameInput).toHaveValue(checkout.customer.firstName)
})
