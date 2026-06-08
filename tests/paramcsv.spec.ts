import {test,expect} from '@playwright/test';
import fs from 'fs';
import {parse} from 'csv-parse/sync'; // to get this we need to install npm install parse-csv

//below are the addtional steps to read data from CSV file.

const filepath='testdata/data.csv';
const logintest=fs.readFileSync(filepath,'utf-8');
const records=parse(logintest,{columns:true,skip_empty_lines:true,relax_column_count:true}) as Array<{email:string,password:string,validity:string}>;

for(const data of records ){
test(`paramcsv ${data.email} and ${data.password}`,async({page})=>{
await page.goto('https://demowebshop.tricentis.com/login');
await page.locator('#Email').fill(data.email);
await page.locator('#Password').fill(data.password);
await page.locator('[value="Log in"]').click();

if (data.validity === 'valid') {
            const logout = page.locator('.ico-logout');
            await expect(logout).toBeVisible({timeout:6000});
        } else {
            const error = page.locator('.validation-summary-errors');
            await expect(error).toBeVisible({timeout:6000});
        }
});
}