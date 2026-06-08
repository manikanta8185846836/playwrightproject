import { Page,Locator } from "@playwright/test";

export class cartpage{

private readonly page: Page;
private readonly productcheck: Locator;

constructor(page: Page){
    this.page = page;
    this.productcheck=page.getByText('Samsung galaxy s6');

}

async productchecklist(){
    await this.productcheck.waitFor({state:'visible'});
    const productname=await this.productcheck.isVisible();
    
}


}