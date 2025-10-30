import { Locator, Page, Selectors } from '@playwright/test'


export default class PwLocatorActions {
    private pageContext: Page
    constructor(platformPage: Page) {
        this.pageContext = platformPage
    }

    async textContent(elementSelector: string): Promise<any> {
        return this.pageContext.locator(elementSelector).textContent()
    }

    async navigateTo(urlToNavigate: string) {
        await this.pageContext.goto(urlToNavigate)
    }

    async getUrl():Promise<any> {
        return this.pageContext.url();
    }

    async clickOnElement(elementSelector: string) {
        //await this.pageContext.bringToFront()
        await this.pageContext
            .locator(elementSelector)
            .click()
            .then(async () => { console.log("Clicked on the element") })
    }
    
    async fillTextOnElement(elementSelector: string, textToFill: string) {
        await this.pageContext
            .locator(elementSelector)
            .fill(textToFill)
            .then()
    }

    async isVisible(elementSelector: string): Promise<boolean> {
        return await this.pageContext.locator(elementSelector).isVisible()
    }

    async getByLinkRole(elementSelector: any): Promise<void>{
         await this.pageContext.getByRole('link', elementSelector).click();
    
    }

    async getByTextBoxRole(elementSelector: any): Promise<void>{
         await this.pageContext.getByRole('textbox', elementSelector).click();
    
    }

    async fillByTextBoxRole(elementSelector: any, element:string): Promise<void>{
         await this.pageContext.getByRole('textbox', elementSelector).fill(element);
    
    }

    async getByButtonRole(elementSelector: any): Promise<void>{
        await this.pageContext.getByRole('button', elementSelector).click();
   
    }

   async getBySearchRole(elementSelector: any): Promise<void>{
    await this.pageContext.getByLabel('Search', elementSelector).click();

    }

    async selectElementByText(elementSelector: string){
        return this.pageContext.getByText(elementSelector);
    }


    
}
