import {test,expect} from '@playwright/test';
import { homepom } from '../pages/homepom';
import { Loginpom } from '../pages/Loginpom';
import { myaccount} from '../pages/myaccountpom';
import { logout as logoutpom } from '../pages/logotpom';
import { TestConfig } from '../test.config';



test('logout', async ({ page }) => {
  const Gotourl = new TestConfig();
 await page.goto(Gotourl.appUrl);
 const home= new homepom(page);
 await home.accountButton1();
 await home.LoginButton1();
const Logindetails = new Loginpom(page);
  await Logindetails.Logincheck(Gotourl.email);
  await Logindetails.Passwordcheck(Gotourl.password);
 await Logindetails.Loginbuttoncheck();
 const logoutpage = new logoutpom(page);
 logoutpage.logoutapp();


});

