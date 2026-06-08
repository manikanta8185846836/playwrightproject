import { Page, Locator } from "@playwright/test";

export class homepom {
    private readonly page: Page;
    private readonly accountButton: Locator;
    private readonly registerButton: Locator;
    private readonly LoginButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.accountButton = page.locator('[title="My Account"]');
        this.registerButton = page.locator('#top-links').getByRole('link', { name: 'Register' });
        this.LoginButton = page.locator('#top-links').getByRole('link', { name: 'Login' });
    }





    async accountButton1() {

        await this.accountButton.click();
    }

    async registerButton1() {
        await this.registerButton.click();

    }

    async LoginButton1() {
        await this.LoginButton.click();
    }

}