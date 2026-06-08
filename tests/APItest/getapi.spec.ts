import { test, expect } from "@playwright/test";

test('apiget', async ({ request }) => {

    const bookingid = '1';

    const response = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingid}`);

    const responsebody = await response.json();
    console.log(responsebody);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);


});

test.only('queryparameter', async ({ request }) => {

    const firstname = 'Jim';
    const lastname = 'Brown';

    const response =
        await request.get("https://restful-booker.herokuapp.com/booking",
            {
                params:
                    { firstname, lastname }
            })
    const responsebody = await response.json();
    console.log(responsebody);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);


});