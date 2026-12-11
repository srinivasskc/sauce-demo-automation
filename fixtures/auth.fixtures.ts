import {test as baseTest, Page} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage.ts'
import users from '../data/users.json' with  {type: 'json'}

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