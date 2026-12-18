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


// Verify filling out the form and click continue

// Verify filling out firstname and click continue

// Verify filling out lastname and click continue

// Verify filling out zipcode and click continue

// verify cancel button
