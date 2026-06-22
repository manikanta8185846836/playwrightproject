import { Page,Locator } from "@playwright/test";
import { Basepage } from "./basepage";

export class cartpage extends Basepage{

readonly page: Page;
private readonly productcheck: Locator;

   constructor(page: Page){
    super(page)
    this.page = page;
    this.productcheck=page.getByText('Samsung galaxy s6');

}

async productchecklist(){
    await this.productcheck.waitFor({state:'visible'});
    const productname=await this.productcheck.isVisible();
    
}


}