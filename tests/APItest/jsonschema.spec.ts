import { test, expect } from '@playwright/test'
import ajv from 'ajv';

test('jsonvalidation', async ({request}) => {
const response = await request.get('https://restful-booker.herokuapp.com/booking/1');
const reponsebody=await response.json();
console.log(reponsebody);

const schema= {
    "type": "object",
  "properties": {
    "firstname": {
      "type": "string"
    },
    "lastname": {
      "type": "string"
    },
    "totalprice": {
      "type": "integer"
    },
    "depositpaid": {
      "type": "boolean"
    },
    "bookingdates": {
      "type": "object",
      "properties": {
        "checkin": {
          "type": "string"
        },
        "checkout": {
          "type": "string"
        }
      },
      "required": [
        "checkin",
        "checkout"
      ]
    },
    "additionalneeds": {
      "type": "string"
    }
  },
  "required": [
    "firstname",
    "lastname",
    "totalprice",
    "depositpaid",
    "bookingdates",
    "additionalneeds"
  ]
}


const ajvValidator=new ajv();
const validate=ajvValidator.compile(schema);
const isvalid=validate(reponsebody);
expect(isvalid).toBeTruthy();

});