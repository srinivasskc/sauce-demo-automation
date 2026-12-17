import {test as baseTest, Page} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage.ts'
import users from '../data/users.json' with  {type: 'json'}
import {InventoryPage} from '../pages/InventoryPage.ts'

type authFixtures = {
    loginPage : Page
}

const test = baseTest.extend<authFixtures>({
    loginPage: async({page}, use)=>{
        // Setting up login
        const loginPage = new LoginPage(page)
        await loginPage.goto()
        await loginPage.login(users.invalid_user.username, users.invalid_user.password)

        // Providing the loginPage to test
        await use(page) 

    }
})



type InventoryPageFixture = {
    inventoryPage : InventoryPage
}

const testWithInventoryPage = test.extend<InventoryPageFixture>({
    inventoryPage : async({page}, use) => {
        const inventoryPage = new InventoryPage(page)
        await use(inventoryPage)
    }
})


export {expect} from '@playwright/test'