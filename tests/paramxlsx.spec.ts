import {test,expect} from '@playwright/test';

import * as fs from 'fs';
import * as XLSX from 'xlsx';


//Below are addtional steps to get data from external json file.

const path = 'testdata/data.xls'
const Workbook= XLSX.readFile(path);
const SheetNames=Workbook.SheetNames[0];
const worksheet= Workbook.Sheets[SheetNames];

const data = XLSX.utils.sheet_to_json(worksheet) as Array<{email: string, password: string, validity: string}>;

for (const {email, password, validity} of data) {
    test(`logintest of ${email} and ${password}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('.ico-login').click();
        await page.locator('#Email').fill(email);
        await page.locator('#Password').fill(password);
        await page.locator('input[value="Log in"]').click();

        if (validity === 'valid') {
            const logout = page.locator('.ico-logout');
            await expect(logout).toBeVisible({timeout:6000});
        } else {
            const error = page.locator('.validation-summary-errors');
            await expect(error).toBeVisible({timeout:6000});
        }
    });
}
