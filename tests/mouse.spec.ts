import {test,expect} from '@playwright/test';

test('drag and drop', async({page})=>{

await page.goto('https://dotesthere.com/#');
const drag=page.locator('[id="column-a"]');
const drop=page.locator('[id="column-b"]');

await drag.dragTo(drop);

await page.pause();

});


test.only('mouse hover',async({page})=>{

await page.goto('https://dotesthere.com/#');
const userCard = page.locator('.figure').filter({
	has: page.locator('[alt="User 1"]')
});

await userCard.hover();
await expect(userCard.getByRole('link',{name:'View profile'})).toBeVisible();



})