import { test, expect } from '@playwright/test';
import fs from 'fs';

test('download file', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/');
    await page.locator('[href="/download"]').click();
    // Below is the method to dowload the files 

    const [download] = await Promise.all([page.waitForEvent('download'),
    page.getByRole('link', { name: 'tmpwgvfn1ih.txt' }).click()]);
// we can save the files to a particular path as below.
    const downloadpath = 'uploads/tmpwgvfn1ih.txt'
    await download.saveAs(downloadpath);
// to verify the file uploaded to path correctly
    const fileexists = fs.existsSync(downloadpath);
    expect(fileexists).toBeTruthy();

    //to clean-up the files from folder

    if(fileexists){

        fs.unlinkSync(downloadpath);
    }

});