
import { Locator, Page } from "@playwright/test";

export class logout{
private readonly page:Page;
private readonly logout:Locator;
private readonly continue:Locator;


constructor(page:Page){
this.page=page;
this.logout=page.locator('[href="https://naveenautomationlabs.com/opencart/index.php?route=account/logout"]').last();
this.continue=page.locator('.btn.btn-primary');

}


async logoutapp(){

await this.logout.click();
await this.continue.click();

}









}