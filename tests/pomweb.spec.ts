import{test,expect} from '@playwright/test';
import { login } from '../pages/loginpage';
import { homepage} from '../pages/homepage';
import { cartpage } from '../pages/cartpage';

test('webtest',async({page})=>{
await page.goto('https://demoblaze.com/');
const loginpage= new login(page);
await loginpage.clickloginlink();
await loginpage.enterusername('manikantaa');
await loginpage.enterpassword('Mani@123');
await loginpage.clickloginbutton();
await page.waitForTimeout(2000);

const home=new homepage(page);
await home.selectsamsungproduct();
await home.addtocartclick();
await home.cartlinkclick();

const cart=new cartpage(page);
await cart.productchecklist();
//expect(cart.productchecklist).toContain('Samsung galaxy s6');
});



