import { test, expect } from '@playwright/test';
import { homepom } from '../pages/homepom';
import { Loginpom } from '../pages/Loginpom';
import { TestConfig } from '../test.config';
import { myaccount } from '../pages/myaccountpom';
test('loginpage @master,@sanity,@regression',async({page})=>{
const url=new TestConfig();
await page.goto(url.appUrl);


const loginlaunch=new homepom(page);
await loginlaunch.accountButton1();
await loginlaunch.LoginButton1();

const appdetails=new Loginpom(page);
await appdetails.Logincheck(url.email);
await appdetails.Passwordcheck(url.password);
await appdetails.Loginbuttoncheck();

const myacc= new myaccount(page);
 const text= await myacc.accounttextcheck();
 expect(text).toBeTruthy();


});