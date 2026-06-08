import { test, expect } from '@playwright/test'


test('barertoken', async ({ request }) => {
    const barertoken = process.env.GITHUB_TOKEN || ''  // Set GITHUB_TOKEN environment variable

    const response=await request.get('https://api.github.com/user', {
        headers:
        {
            authorization:`Bearer ${barertoken}`
        }
    })

expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200);
const responsebody=await response.json();
console.log(responsebody)

});