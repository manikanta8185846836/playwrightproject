import { Page,Locator } from "@playwright/test";

export class Loginpom{

private readonly page:Page;
private readonly Loginfill:Locator;
private readonly passwordfill:Locator;
private readonly Loginbutton1:Locator;
private readonly errortext:Locator;

constructor(page:Page){
this.page=page;
this.Loginfill=page.locator('#input-email');
this.passwordfill=page.locator('#input-password');
this.Loginbutton1=page.locator('[value="Login"]');
this.errortext=page.locator('.alert.alert-danger.alert-dismissible');

}

async Logincheck(username:string){
await this.Loginfill.fill(username)

}

async Passwordcheck(password2:string){
await this.passwordfill.fill(password2)

}

async Loginbuttoncheck(){
await this.Loginbutton1.click();

}

async errorcheck(){
return(await this.errortext.textContent());
}}