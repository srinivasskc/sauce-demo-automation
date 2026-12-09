import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import users from '../data/users.json' with { type: 'json' }

let loginPage: LoginPage;

test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
})

// Test Case - 1: Valid Credentials
test("Login with valid credentials @smoke", async({page}) => {
    await page.getByRole("textbox", {name: "Username"}).fill(users.standard_user.username)
    await page.getByRole("textbox", {name: "Password"}).fill(users.standard_user.password)
    await page.getByRole("button", {name: "Login"}).click()

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page.getByText("Products")).toBeVisible()
})