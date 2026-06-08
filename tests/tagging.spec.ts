import{test,expect} from '@playwright/test'

//npx playwright test tests/tagging.spec.ts --grep "@sanity"
//npx playwright test tests/tagging.spec.ts --grep "@regression"
//npx playwright test tests/tagging.spec.ts --grep "@sanity | @regression"
//npx playwright test tests/tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)"

test('@sanity @regression test1',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('.ico-login').click();
        await page.locator('#Email').fill('advika3143@gmail.com');
        await page.locator('#Password').fill('Advika123');
        await page.locator('input[value="Log in"]').click();
});

test('test2',{tag:['@sanity','@regression']},async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('.ico-login').click();
        await page.locator('#Email').fill('advika3143@gmail.com');
        await page.locator('#Password').fill('Advika123');
        await page.locator('input[value="Log in"]').click();
});

test('@regression test3',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('.ico-login').click();
        await page.locator('#Email').fill('advika3143@gmail.com');
        await page.locator('#Password').fill('Advika123');
        await page.locator('input[value="Log in"]').click();
});