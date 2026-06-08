import{test,expect}from'@playwright/test';
import { homepom } from '../pages/homepom';
import { Loginpom} from '../pages/Loginpom';
import { myaccount} from '../pages/myaccountpom';
import { TestConfig } from '../test.config';
import { DataProvider } from '../utils/dataprovider';

const filePath='testdata/testdata.json';
const Josntestdata= DataProvider.getTestDataFromJson(filePath);

for(const data of Josntestdata){
test(`data driven:${data.username} @datadriven`,async({page})=>{

const config =new TestConfig();
await page.goto(config.appUrl);

const accountbutton=new homepom(page);
await accountbutton.accountButton1();
await accountbutton.LoginButton1();

const Login= new Loginpom(page);
await Login.Logincheck(data.email);
await Login.Passwordcheck(data.password);
await Login.Loginbuttoncheck();

if(data.expected && data.expected.toLowerCase()==='success'){
const myacc= new myaccount(page);
const check=await myacc.accounttextcheck();
expect(check).toBeTruthy();
}
else
    {
const Login= new Loginpom(page);
const error= await Login.errorcheck();
expect(error).toBe('Warning: No match for E-Mail Address and/or Password.');
}


} )
}