import { expect, Page } from '@playwright/test'


export default class PwExpectValidator {
    private pageContext: Page
    constructor(platformPage: Page) {
        this.pageContext = platformPage
    }
    async toHaveTitle(titleValue: any) {
        await expect.soft(this.pageContext).toHaveTitle(titleValue)
    }
    async toBeTruthy(elementSelector: string, logMessage: string) {
        let locatedElement = await this.pageContext.locator(elementSelector)
        await expect.soft(locatedElement, { message: logMessage }).toBeTruthy();
    }
    async toBeVisible(elementSelector: any, logMessage: string) {
        let locatedElement = await this.pageContext.locator(elementSelector)
        await expect(locatedElement, { message: logMessage }).toBeVisible();
        await expect(locatedElement).toHaveText(logMessage);
    }

    async toBeEqual(actualText: string, expectedText: string) {
        await expect(actualText).toBe(expectedText);
    }

}