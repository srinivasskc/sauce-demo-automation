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