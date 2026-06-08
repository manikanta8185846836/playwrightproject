import {test,expect} from '@playwright/test'

test('makemytrip', async({page})=>{

await page.goto('https://www.makemytrip.com/');
await expect(page).toHaveURL('https://www.makemytrip.com/')
await page.getByRole('button',{name:'Login'}).click();
await page.getByPlaceholder('Enter Mobile Number').fill('8185846836');
await page.getByRole('button',{name:'continue'}).click();
await page.waitForTimeout(5000);
// TODO: Enter OTP here when testing with real credentials
//await page.getByPlaceholder('Enter OTP here').fill('');
await page.getByRole('button',{name:'Verify & Create acccount'}).click();
await page.getByRole('link',{name:'Hotels',exact:true}).click();
await page.getByRole('textbox',{name:'where do you want to stay?'}).fill('hy');
await page.getByText('Hyderbad',{exact:true}).click();
await page.getByRole('gridcell',{name:'Thu Jun 04 2026'}).click();
await page.getByRole('gridcell',{name:'Sat Jun 06 2026'}).click();
await page.getByRole('button',{name:'Increase value from 1'}).click();
await page.getByLabel('Adults counter').getByRole('button',{name:'Increase value from 2'}).click();
await page.getByRole('button',{name:'Apply'}).click();
await expect(page.getByLabel('city')).toContainText('Hyd');
});

import { Locator ,Page} from '@playwright/test';
export class Login{
    readonly page: Page;
    readonly loginbutton: Locator;
    readonly mobilenumber: Locator;
    readonly continuebutton: Locator;

    constructor(page: Page){
        this.page = page;
        this.loginbutton = page.getByRole('button', {name: 'Login'});
        this.mobilenumber = page.getByPlaceholder('Enter Mobile Number');
        this.continuebutton = page.getByRole('button', {name: 'continue'});
    }

    async login(mnumber: string){
        await this.loginbutton.click();
        await this.mobilenumber.fill(mnumber);
        await this.continuebutton.click();
    }
}