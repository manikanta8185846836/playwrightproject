import { test, expect, } from '@playwright/test'

test('basictest', async ({ request }) => {
    await request.get('htts/ajfkmgl,.g;g',
        {
            headers:
            {
                authorization: 'basic' + Buffer.from("user:pass").toString('base64')
            }

        })



})