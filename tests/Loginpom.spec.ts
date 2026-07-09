import { test, expect } from '../Fixtures/pomFixture';
import { TestConfig } from '../test.config';


test('loginpage @master,@sanity,@regression', async({page, myaccount, homepom, Loginpom}) => {
  const url = new TestConfig();
  await page.goto(url.appUrl);

  await Loginpom.Logincheck(url.email);
  await Loginpom.Passwordcheck(url.password);
  await Loginpom.Loginbuttoncheck();

  const text = await myaccount.accounttextcheck();
  expect(text).toBeTruthy();
})