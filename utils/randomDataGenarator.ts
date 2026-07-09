import {faker} from '@faker-js/faker';

// @ts-ignore
export class randomDataUtil{

static getFirstname(){
return faker.person.firstName();
}

static getLastname(){
return faker.person.lastName();
}

static getEmail(){
return faker.internet.email();
}

static getPhoneNumber(){
return faker.phone.number();
}

static getPassword(){
return faker.internet.password();
}
}