import {test, expect} from '@playwright/test';

test('file upload', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator('#file-upload').setInputFiles('uploads/file.txt');
    await page.locator('#file-submit').click();
    const uploadcheck=await page.locator('#uploaded-files').textContent();
    expect(uploadcheck).toContain('file.txt');
    console.log("file uploaded sucessfully");
    await page.pause();
});

//Below is the process for uploding multiple files. By declaring the files in array form.

test.only('multiple files',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator('#file-upload').setInputFiles(['uploads/file.txt','uploads/ecard.pdf']);
    await page.locator('#file-submit').click();
    const uploadcheck1=await page.locator('#uploaded-files').textContent();
    expect(uploadcheck1).toContain('file.txt');


});