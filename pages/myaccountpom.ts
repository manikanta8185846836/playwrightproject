import { Page,Locator } from "@playwright/test";

export class myaccount{
private readonly page:Page;
private readonly accounttext:Locator;



constructor(page:Page){

this.page=page;
this.accounttext=page.locator('#content').getByRole('heading', { name: 'My Account' });


}

async accounttextcheck(){
return await this.accounttext.textContent();


}



}