import{expect,test,Locator} from '@playwright/test'

test('webpage', async({page})=>{
await page.goto('https://demowebshop.tricentis.com/');
await page.locator('#small-searchterms').click();
await page.locator('#small-searchterms').fill('smartphone');
await page.locator('input[type="submit"]').click();
console.log(await page.locator('.product-title').allTextContents());






});