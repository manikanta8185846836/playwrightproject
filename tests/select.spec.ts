
import{expect,Locator,test}from'@playwright/test';
test('select option',async({page})=>{
await page.goto('https://practicetestautomation.com/practice-test-table/');
const options:Locator=page.locator('#sortBy>option');
const orginal:string[]=await options.allTextContents();
const sorted:string[]=orginal.sort();
console.log(sorted);








});