import {test as baseTest} from "@playwright/test";
import { homepom } from '../pages/homepom';
import { Loginpom} from '../pages/Loginpom';
import { myaccount} from '../pages/myaccountpom';


type pages={
homepom:homepom;
Loginpom:Loginpom;
myaccount:myaccount;
}

const testpages= baseTest.extend<pages>({
homepom: async({page},use)=>{
await use(new homepom(page));
},
Loginpom: async({page},use)=>{
await use(new Loginpom(page));
},
myaccount: async({page},use)=>{
await use(new myaccount(page));
}

})

export const test=testpages;
export const expect=testpages.expect;