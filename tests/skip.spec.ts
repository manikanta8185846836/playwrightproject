import {test,expect} from '@playwright/test'

test('skip',async({page})=>{

await page.goto('https://demowebshop.tricentis.com/login');
await page.getByRole('link',{name:'Books'}).first().click();
await page.getByRole('link',{name:'Computing and Internet'}).first().click();
await page.locator('.button-1.add-to-cart-button').click();
await page.pause();



});