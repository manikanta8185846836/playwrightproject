import {test,expect}from '@playwright/test'

const logintest:string[][]=[
["advika3143@gmail.com","Advika123","valid"],
["mani12@gmail.com","kanta","invalid"],
["pallavi@gmail.com","not","invalid"],
["","","invalid"]
];

for (const [email, password, validty] of logintest) {
    test(`logintest of ${email} and ${password}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('.ico-login').click();
        await page.locator('#Email').fill(email);
        await page.locator('#Password').fill(password);
        await page.locator('input[value="Log in"]').click();

        if (validty === 'valid') {
            const logout = page.locator('.ico-logout');
            await expect(logout).toBeVisible({timeout:6000});
        } else {
            const error = page.locator('.validation-summary-errors');
            await expect(error).toBeVisible({timeout:6000});
        }
    });
}








