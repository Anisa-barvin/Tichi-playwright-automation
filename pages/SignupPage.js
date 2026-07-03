class SignupPage {

    constructor(page) {

        this.page = page;

        // Fields
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.mobile = page.locator('#phoneNumber');
        this.email = page.locator('#email');
        this.password = page.locator('#password');
        this.confirmPassword = page.locator('#confirmPassword');
         this.passwordEye =
page.locator('#password').locator('xpath=following-sibling::button');
        // Buttons
        this.signupBtn = page.getByRole('button', { name: 'Sign Up' });

        // Checkbox
        this.termsCheckbox = page.getByRole('checkbox');

        // Password Toggle
        this.passwordEye = page.locator('#password').locator('xpath=following-sibling::button');
        this.confirmEye = page.locator('#confirmPassword').locator('xpath=following-sibling::button');

        // Validation
        this.firstNameRequired = page.getByText('First name is required');
       this.passwordRequired = page.getByText(
    'Password is required',
    { exact: true }
);
        this.confirmPasswordRequired = page.getByText('Confirm password is required');
        this.passwordMismatch = page.getByText('Passwords do not match');

        // Verify account page
this.verifyAccount = page.getByRole('heading', {
    name: 'Verify your account'
});

this.resendButton = page.getByRole('button', {
    name: 'Resend Verification'
});
    }

    async togglePassword() {
    await this.passwordEye.click();
}
async openSignup(email) {

    await this.page.goto('/login');

    await this.page.locator('#email').fill(email);

    await this.page.locator('button[type="submit"]').click();

    console.log(await this.page.url());

}

    async fillFirstName(name) {
        await this.firstName.fill(name);
    }

    async fillLastName(name) {
        await this.lastName.fill(name);
    }

    async fillMobile(number) {
        await this.mobile.fill(number);
    }

    async fillEmail(email) {
        await this.email.fill(email);
    }

    async fillPassword(password) {
        await this.password.fill(password);
    }

    async fillConfirmPassword(password) {
        await this.confirmPassword.fill(password);
    }

async acceptTerms() {

    await this.termsCheckbox.scrollIntoViewIfNeeded();

    await this.termsCheckbox.click();

}
    async clickSignup() {
        await this.signupBtn.click();
    }

}

module.exports = SignupPage;