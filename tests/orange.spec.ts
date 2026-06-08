import { expect, test, Locator } from '@playwright/test';

test('orange hrm',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await page.getByRole('textbox',{name:'Username'}).fill('Admin');
await page.getByRole('textbox',{name:'Password'}).fill('admin123');
await page.waitForTimeout(60000);
await page.getByRole('button',{name:'Login'}).click();
await page.getByRole('link',{name:'Admin'}).click();
await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
await page.getByRole('option',{name:'Admin'}).click();
await page.locator('.oxd-icon.bi-pencil-fill').nth(1).click();
await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
await page.getByRole('option',{name:'ESS'}).click();
await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').last().click();
await page.getByRole('option',{name:'Enabled'}).click();
await page.locator('.oxd-icon.bi-check.oxd-checkbox-input-icon').click();
await page.getByRole('textbox',{name:'Password*'}).fill('manikanta');
await page.getByLabel('Confirm Password*').fill('manikanta');
await page.getByRole('button',{name:'Save'}).click();
});