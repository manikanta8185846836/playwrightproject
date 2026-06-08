import{test,expect} from '@playwright/test'
import fs from 'fs';




test('post json', async({request})=>{

    //below path is needed to drive data from external json file

const josnpath= 'testdata/postdata.json'
const requestbody= JSON.parse(fs.readFileSync(josnpath,'utf-8'));

const response=await request.post(' https://restful-booker.herokuapp.com/booking',
    {data:requestbody});

    const responsebody=await response.json();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

  const booking= responsebody.booking;

  expect(booking).toMatchObject({
     "firstname": requestbody.firstname,
    "lastname": requestbody.lastname,
    "totalprice": requestbody.totalprice,
    "depositpaid": requestbody.depositpaid,
    "additionalneeds": requestbody.additionalneeds
  });




});