import {test, expect, Page} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'

let loginPage;

test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
})

// Test Case - 1: Valid Credentials
test("Login with valid credentials @smoke", async({page}) => {
    await page.getByRole("textbox", {name: "Username"}).fill("standard_user")
    await page.getByRole("textbox", {name: "Password"}).fill("secret_sauce")
    await page.getByRole("button", {name: "Login"}).click()

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page.getByText("Products")).toBeVisible()
})