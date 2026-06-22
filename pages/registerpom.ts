import { Page, Locator } from "@playwright/test";
import { Basepage } from "./basepage";

export class RegisterPage extends Basepage {
    readonly Page: Page;
    private readonly FirstName: Locator;
    private readonly LastName: Locator;
    private readonly email: Locator;
    private readonly Telephone: Locator;
    private readonly password: Locator;
    private readonly passwordconfirm: Locator;
    private readonly privatepolicy: Locator;
    private readonly continuebutton: Locator;
    private readonly checktext: Locator;



    constructor(page: Page) {
        super(page)
        this.Page = page;
        this.FirstName = page.locator('#input-firstname');
        this.LastName = page.locator('#input-lastname');
        this.email = page.locator('#input-email');
        this.Telephone = page.locator('#input-telephone');
        this.password = page.locator('#input-password');
        this.passwordconfirm = page.locator('#input-confirm');
        this.privatepolicy = page.locator('[type="checkbox"]');
        this.continuebutton = page.locator('[type="submit"]');
        this.checktext = page.getByText('Your Account Has Been Created!');

    }

    async efirstName(firstname: string) {
        await this.fillFormField(this.FirstName, firstname);
    }

    async elastName(Lastname: string) {
        await this.fillFormField(this.LastName, Lastname);
    }
    async femail(email: string) {
        await this.fillFormField(this.email , email);
    }

    async Etelephone(phonenumber: string) {
        await this.fillFormField(this.Telephone,phonenumber);
    }

    async fpassowrd(Password: string) {
        await this.password.fill(Password);
    }

    async cpassword(cpassword: string) {
        await this.passwordconfirm.fill(cpassword);

    }

    async privatepolicy1() {
        await this.privatepolicy.check();

    }

    async continue() {
        await this.continuebutton.click();

    }

    async checktext1() {
        return await this.checktext.textContent();

    }

    async register(userdata: {
        FirstName: string;
        LastName: string;
        email: string;
        telephone: string;
        password: string;
        passwordconfirm: string;
    }): Promise<void> {
        await this.FirstName.fill(userdata.FirstName);
        await this.LastName.fill(userdata.LastName);
        await this.email.fill(userdata.email);
        await this.Telephone.fill(userdata.telephone);
        await this.password.fill(userdata.password);
        await this.passwordconfirm.fill(userdata.passwordconfirm);
        await this.continuebutton.click();
    }


}