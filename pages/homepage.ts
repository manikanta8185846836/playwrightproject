import { Page, Locator } from "@playwright/test";
import { Basepage } from "./basepage";

export class homepage extends Basepage {

    readonly page: Page;
    private readonly samsungproduct: Locator;
    private readonly addtocart: Locator;
    private readonly cartlink: Locator;

    constructor(page: Page) {
        super(page)
        this.page = page;
        this.samsungproduct = page.getByRole('link', { name: 'Samsung galaxy s6' });
        this.addtocart = page.locator('[onclick="addToCart(1)"]');
        this.cartlink = page.locator('#cartur');
    }

    async selectsamsungproduct() {
        await this.clickElement(this.samsungproduct);
    }

    async addtocartclick() {
        await this.addtocart.waitFor({ state: 'visible' });
        await this.clickElement(this.addtocart);
        await this.page.waitForEvent('dialog').then(dialog => dialog.accept());
    }

    async cartlinkclick() {
        await this.clickElement(this.cartlink);
    }

}