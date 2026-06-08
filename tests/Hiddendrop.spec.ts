import{expect,test,Locator} from '@playwright/test'

test('Hidden drop',async({page})=>{
await page.goto('https://www.flipkart.com/');
await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('mobile');
await page.waitForTimeout(30000);
const text=console.log(page.locator('.col-12-12 I01Bvi').textContent());








});