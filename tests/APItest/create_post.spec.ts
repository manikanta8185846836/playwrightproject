import{test,expect,request} from '@playwright/test'

test('create post reuest', async({request})=>{

const requestbody= {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

const response=await request.post("https://restful-booker.herokuapp.com/booking",
    {data:requestbody})
;
const responsebody=await response.json();
console.log(responsebody);
expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200);

const booking= responsebody.booking;

expect(booking).toMatchObject(
    {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
   "additionalneeds" : "Breakfast"
})


});