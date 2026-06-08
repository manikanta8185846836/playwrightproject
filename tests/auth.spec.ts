import{test,expect,chromium} from '@playwright/test';

//approach 2 passing creditials in URL directly.

test('auth',async()=>{
//browser-->context-->page
const browser= await chromium.launch();
const context= await browser.newContext();
const page =await context.newPage();

await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');
await page.waitForLoadState();
const success=await page.getByRole('heading',{name:'Basic Auth'}).textContent();
console.log(success);

});


//approach 2 passing creditials in context

test.only('auth1',async()=>{
//browser-->context-->page
const browser= await chromium.launch();
const context= await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
const page =await context.newPage();

await page.goto('https://the-internet.herokuapp.com/basic_auth');
await page.waitForLoadState();
const success=await page.getByRole('heading',{name:'Basic Auth'}).textContent();
console.log(success);

});