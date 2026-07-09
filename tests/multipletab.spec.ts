import{test,expect,chromium} from '@playwright/test';

test('new tab',async()=>{
//browser-->context-->page
const browser= await chromium.launch();
const context= await browser.newContext();
const page =await context.newPage();

await page.goto('https://dotesthere.com/');

// below two steps should go parellel to handle multiple windows

const [page1]=await Promise.all
([context.waitForEvent('page'),
await page.locator('[onclick="openNewWindow()"]').click()]); 

});


//same approach for multiple tabs and popups.

test.only('windows',async()=>{

const browser= await chromium.launch();
const context=await browser.newContext();
const page=await context.newPage();

await page.goto('https://the-internet.herokuapp.com/windows');
const [page1]=await Promise.all([context.waitForEvent('page'),
await page.locator('[target="_blank"]').nth(1).click()]);

const title=await page1.locator('.hero__title').textContent();
console.log(title);

const text= await page.getByRole('heading',{name:'Opening a new window'}).textContent();
console.log(text);

});

