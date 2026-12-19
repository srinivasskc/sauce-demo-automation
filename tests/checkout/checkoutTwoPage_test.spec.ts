import {test, expect} from '@playwright/test'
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
})

// Test: Overview shows right item and prices - item name, item price, tax, total.
test("Verify the elements on Checkout Page Two", async({page})=> {
    await expect(page).toHaveURL(/checkout-step-two\.html/)
    await expect(checkoutTwoPage.checkoutPageTwoTitle).toHaveText(constants.texts.checkout_page_two_title)
    await expect(checkoutTwoPage.checkoutPageTwoCartItem).toBeVisible()
    await expect(checkoutTwoPage.checkoutPageTwoCartItemName).toHaveText(constants.texts['product_Sauce Labs Onesie'])
    await expect(checkoutTwoPage.checkoutPageTwoCartItemPrice).toHaveText(constants.texts['product_Sauce Labs Onesie_price'])
    await expect(checkoutTwoPage.checkoutPageTwoPaymentInfoValue).toHaveText(constants.texts.checkout_page_two_payment_info)
    await expect(checkoutTwoPage.checkoutPageTwoShippingInfoValue).toHaveText(constants.texts.checkout_page_two_shipping_info)
    await expect(checkoutTwoPage.checkoutPageTwoSubTotalValue).toHaveText(constants.texts.checkout_page_two_item_sub_total_value)
    await expect(checkoutTwoPage.checkoutPageTwoTaxLabel).toHaveText(constants.texts.checkout_page_two_tax_value)
    await expect(checkoutTwoPage.checkoutPageTwoTotalLabel).toHaveText(constants.texts.checkout_page_total_value)
})


// Test: Click Finish and check finish page url.
test("Click Finish button", async({page}) => {
    await checkoutTwoPage.clickCheckoutPageTwoFinishButton()
    await expect(page).toHaveURL(/checkout-complete\.html/)
    await expect(checkoutCompletePage.checkoutCompleteTitle).toHaveText(constants.texts.checkout_page_complete_title)
    await expect(checkoutCompletePage.checkoutCompleteCartIconButton).toHaveAccessibleName("Cart, empty")
})

// Test: Click Cancel from overview page, lands on inventory page.
test("Click Cancel Button on Checkout Page Two", async({page}) => {
    await checkoutTwoPage.clickCheckoutPageTwoCancelButton()
    await expect(page).toHaveURL(/inventory\.html/)
    await expect(inventoryPage.productsTitle).toHaveText(constants.texts.products)
    await expect(inventoryPage.cartIconButton).toHaveAccessibleName("Cart, 1 items")
})



/* Pending:
 Totals are only compared with fixed strings. Add a test that the numbers are consistent: item total + tax = total. This catches a wrong calculation even if the product or price changes:
// read the three numbers, then
expect(subtotal + tax).toBeCloseTo(total, 2)
   This needs a small helper that turns "Tax: $0.64" into 0.64, like your getProductPrices.


 Only one product is ever tested. A second test with two products would check that both appear and that the item total adds up. That needs a different beforeEach, or adding the second product inside the test  
*/
