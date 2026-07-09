import{expect,test,Locator}from '@playwright/test'

//dont follow this below test approach refer test dia.spec---- mani

test('dialogs',async({page})=>{
await page.goto('https://dotesthere.com/');
await page.getByRole('link',{name:'JavaScript Alerts'}).click();
page.on('dialog',async(dialog:any)=>{
    console.log(dialog.type())
    console.log(dialog.message());
    await dialog.accept()});
    const text=page.getByText('You successfully clicked an alert');
    expect(text).toHaveText('You successfully clicked an alert');
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    
});

test('confirm',async({page})=>{
await page.goto('https://dotesthere.com/');
await page.getByRole('link',{name:'JavaScript Alerts'}).click();
page.on('dialog',dialog=>{
    console.log(dialog.type());
    console.log(dialog.message());
    dialog.accept();
});
await page.getByRole('button',{ name:'Click for JS Confirm'}).click();
});


test('prompt',async({page})=>{
await page.goto('https://dotesthere.com/');
page.on('dialog',dialog=>{
    console.log(dialog.type());
    console.log(dialog.message());
    dialog.accept('mani');
});

await page.getByRole('link',{name:'JavaScript Alerts'}).click();
await page.getByRole('button',{name:'Click for JS Prompt'}).click();




});
