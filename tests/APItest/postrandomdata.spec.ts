import {test,expect} from '@playwright/test'
import { faker } from '@faker-js/faker'
import { DateTime } from 'luxon'

test('Create post with random data', async ({ request }) => {
    const firstname = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalprice = faker.number.int({min:100,max:5000});
    const depositpaid = faker.datatype.boolean();
    const checkin= DateTime.now().toFormat('yyyy,mm,dd');
    const checkout=DateTime.now().plus({day:5}).toFormat('yyyy,mm,dd');
    
    const bookingData = {
        "firstname": firstname,
        "lastname": lastName,
        "totalprice": totalprice,
        "depositpaid": depositpaid,
        "bookingdates": {
            "checkin": checkin,
            "checkout": checkout,
        },
        "additionalneeds": "Breakfast"
    };

    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: bookingData
    });
    
    expect(response.status()).toBe(200);
});