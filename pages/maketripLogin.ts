import { Page,Locator } from "@playwright/test";

export class Login{

    readonly page:Page;
    readonly LoginButton:Locator;
    readonly MobileNumber:Locator;
    readonly ContinueButton:Locator;

    constructor(page:Page){
this.page=page;
this.LoginButton=page.getByRole('button',{name:'Login or Create Account'});
this.MobileNumber=page.getByPlaceholder('MobileNumber');
this.ContinueButton=page.getByRole('button',{name:'continue'});



    }


    async Loginmethod(){
    await this.LoginButton.click();
 }

   async Mobile(){
    await this.MobileNumber.fill('1939405060');

 }

   async continue(){
    await this.ContinueButton.click();
    
 }

}