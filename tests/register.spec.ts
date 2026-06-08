import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/registerpom';
import { homepom } from '../pages/homepom';
import { faker } from '@faker-js/faker';
import { TestConfig } from '../test.config';
import { randomDataUtil } from '../utils/randomDataGenarator';

test('register @sanity', async ({ page }) => {
    const config = new TestConfig();

    await page.goto(config.appUrl);

    const home = new homepom(page);
    await home.accountButton1();
    await home.registerButton1();

    const register1 = new RegisterPage(page);
    await register1.efirstName(randomDataUtil.getFirstname());
    await register1.elastName(randomDataUtil.getLastname());
    await register1.femail(randomDataUtil.getEmail());
    await register1.Etelephone(randomDataUtil.getPhoneNumber());
    const rpassword = randomDataUtil.getPassword();
    await register1.fpassowrd(rpassword);
    await register1.cpassword(rpassword);
    await register1.privatepolicy1();
    await register1.continue();
    const message = await register1.checktext1();
    expect(message).toContain('Your Account Has Been Created!');







});
