import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import users from '../data/users.json' with { type: 'json' }
import constants from '../data/constants.json' with { type: 'json' }

let loginPage: LoginPage;

test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
})

// Test Case - 1: Valid Credentials
test("Login with valid credentials @smoke", async({page}) => {
    await loginPage.login(users.standard_user.username, users.standard_user.password)
    await expect(page).toHaveURL(`${constants.url.base}${constants.url.inventory}`)
    await expect(page.getByText(constants.texts.products)).toBeVisible()
})