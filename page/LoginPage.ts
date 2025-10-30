
import { Page } from '@playwright/test'
import PwLocatorActions from '../utils/PwLocatorActions'
import PwExpectValidator from '../utils/PwExpectValidator'
import data from '../testData/testData.json';


export default class Login {
    private pwLocatorActions: PwLocatorActions
    private pwExpectValidator: PwExpectValidator

    constructor(loginPage: Page) {
        this.pwLocatorActions = new PwLocatorActions(loginPage)
        this.pwExpectValidator = new PwExpectValidator(loginPage)
    }

    async loginWithValidCredentials(): Promise<void> {
        await this.pwLocatorActions.navigateTo(data.loginUrl);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.username, data.testData.validUsername);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.password, data.testData.validPassword);
        await this.pwLocatorActions.getByButtonRole(this.selectors.submitBtn);
        await this.pwExpectValidator.toBeVisible(this.selectors.loginMsgClass, this.selectors.loginMsg);
    }

    async logout(): Promise<void> {
        await this.pwLocatorActions.getByLinkRole(this.selectors.logout);
        await this.pwExpectValidator.toBeVisible(this.selectors.loginPageTitle, this.selectors.loginPage);
    }

    async verifyHomePageTitle(): Promise<void> {
        await this.pwExpectValidator.toHaveTitle(this.selectors.HomepageTitle);
    }

    async verifyHomePageUrl(): Promise<void> {
        await this.pwExpectValidator.toBeEqual(await this.pwLocatorActions.getUrl(), data.homeUrl);
    }

    async loginWithInvalidUsername(): Promise<void> {
        await this.pwLocatorActions.navigateTo(data.loginUrl);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.username, data.testData.invalidUsername);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.password, data.testData.validPassword);
        await this.pwLocatorActions.getByButtonRole(this.selectors.submitBtn);
        await this.pwExpectValidator.toBeVisible(this.selectors.errorUsernameToast, this.selectors.invalidUserToast);
    }

    async loginWithInvalidPassword(): Promise<void> {
        await this.pwLocatorActions.navigateTo(data.loginUrl);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.username, data.testData.validUsername);
        await this.pwLocatorActions.fillByTextBoxRole(this.selectors.password, data.testData.invalidPassword);
        await this.pwLocatorActions.getByButtonRole(this.selectors.submitBtn);
        await this.pwExpectValidator.toBeVisible(this.selectors.errorPasswordToast, this.selectors.invalidPassToast);
    }


    selectors = {
        "invalidUserToast": "Your username is invalid!",
        "invalidPassToast": "Your password is invalid!",
        "loginMsg": "Logged In Successfully",
        "HomepageTitle": "Logged In Successfully | Practice Test Automation",
        "errorUsernameToast": "//div[text()='Your username is invalid!']",
        "errorPasswordToast": "//div[text()='Your password is invalid!']",
        "loginPageTitle": "//h2[text()='Test login']",
        "loginPage":  "Test login",
        "submitBtn": "'Submit'",
        "loginMsgClass": ".post-title",
        "username":{ name: 'Username' },
        "password":{ name: 'Password' },
        "logout":{ name: 'Log out' }
    }

}
 

