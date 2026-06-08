import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/hotels/');
  await page.locator('.cstmModal > div > div').click();
  await page.getByRole('link', { name: 'Hotels', exact: true }).click();
  await page.getByRole('textbox', { name: 'Where do you want to stay?' }).fill('hy');
  await page.getByText('Hyderabad', { exact: true }).click();
  await page.getByRole('gridcell', { name: 'Wed Jun 03' }).click();
  await page.getByLabel('Wed Jun 17').getByText('17').click();
  await page.getByRole('button', { name: 'Increase value from 1' }).click();
  await page.getByRole('group', { name: 'Adults counter' }).getByLabel('Increase value from').click();
  await page.getByRole('button', { name: 'APPLY' }).click();
});