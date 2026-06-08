import{test,expect,Locator}from'@playwright/test';

test('check actions',async({page})=>{

await page.goto('https://practicetestautomation.com/practice-test-table/');
const checkbox:Locator=page.getByLabel('Beginner');
await checkbox.check();
expect(checkbox.isChecked);



const allcheckboxs:string[]= ['Beginner','Intermediate','Advanced'];
const allcheck:Locator[]=allcheckboxs.map(index=>page.getByLabel(index));
for(const checkbox of allcheck){
await checkbox.check();
expect(checkbox.isChecked);
}


for(const checkbox of allcheck.slice(-3)){


    await checkbox.uncheck();
    expect(await checkbox.isChecked()).not.toBeTruthy();
}
});


test('All checkboxs',async({page})=>{
await page.goto('https://practicetestautomation.com/practice-test-table/');






});