import { Page,Locator } from "@playwright/test";

export class homepage{

private readonly page:Page;
private readonly samsungproduct:Locator;
private readonly addtocart :Locator;
private readonly cartlink :Locator;

constructor(page:Page){
this.page = page;
this.samsungproduct=page.getByRole('link', { name: 'Samsung galaxy s6' });
this.addtocart=page.locator('[onclick="addToCart(1)"]');
this.cartlink=page.locator('#cartur');
}

async selectsamsungproduct(){
    await this.samsungproduct.click();
}

async addtocartclick(){
    await this.addtocart.waitFor({state:'visible'});
    await this.addtocart.click();
    await this.page.waitForEvent('dialog').then(dialog => dialog.accept());
}

async cartlinkclick(){
await this.cartlink.click();
}

}