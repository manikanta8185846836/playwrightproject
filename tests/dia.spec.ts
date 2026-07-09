import {test,expect}from '@playwright/test';

test('dia',async({page})=>{

await page.goto('https://dotesthere.com/');
page.on('dialog',async(dialog)=>{ 
console.log (dialog.message());
await dialog.accept();
});
await page.getByRole('button',{name:'Click for JS Alert'}).click();



const text= await page.getByText('You successfully clicked an alert').textContent();
console.log(text);

});


test('javapop',async({page})=>{
await page.goto('https://dotesthere.com/');
page.on('dialog',(dialog)=>{
console.log(dialog.message());
console.log(dialog.type());
dialog.accept();


});
await page.getByRole('button',{name:'Click for JS Confirm'}).click();


const text= await page.getByText('You clicked: Ok').textContent();
console.log(text);
});


test('js prom',async({page})=>{

    await page.goto('https://dotesthere.com/');

    page.on('dialog',(dialog)=>{
    console.log(dialog.type());
    console.log(dialog.message());
    dialog.accept('mani');
    });
await page.getByRole('button',{name:'Click for JS Prompt'}).click();
const text= await page.getByText('You entered: mani').textContent();
console.log(text);

});