import {test,expect} from '@playwright/test'

test('storage',async({page})=>{

await page.goto('https://demowebshop.tricentis.com/login');
await page.locator('#Email').fill('advika143@gmail.com');
await page.locator('#Password').fill('Mani@123');
await page.locator('.button-1.login-button').click();
await page.context().storageState({path:'testdata/auth.json'})


})