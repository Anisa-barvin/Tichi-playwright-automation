const { test, expect } = require('@playwright/test');

const SignupPage = require('../pages/SignupPage');
const data = require('../utils/testData');

function generateEmail() {
    return `anisa${Date.now()}${Math.floor(Math.random() * 1000)}@gmail.com`;
}

test('TC_SIGNUP_01 - Successful Signup', async ({ page }) => {
    
    console.log(data.signup.email);

    const signup = new SignupPage(page);

    const email = generateEmail();

await signup.openSignup(email);

    await signup.fillFirstName(data.signup.firstName);
    await signup.fillLastName(data.signup.lastName);
    await signup.fillMobile(data.signup.mobile);
    await signup.fillPassword(data.signup.password);
    await signup.fillConfirmPassword(data.signup.password);

    await signup.acceptTerms();

    await signup.clickSignup();
    await page.waitForTimeout(3000);

    await expect(signup.verifyAccount).toBeVisible();

    await expect(signup.resendButton).toBeVisible();

});

test('TC_SIGNUP_02 - First Name Required', async ({ page }) => {
 console.log(data.signup.email);
    const signup = new SignupPage(page);

    const email = generateEmail();

await signup.openSignup(email);

    await signup.fillLastName("A");
    await signup.fillMobile(data.signup.mobile);
    await signup.fillPassword("Anisa@2005");
    await signup.fillConfirmPassword("Anisa@2005");

    await signup.acceptTerms();

    await signup.clickSignup();

    await expect(signup.firstNameRequired).toBeVisible();

});

test('TC_SIGNUP_03 - Password Required', async ({ page }) => {

    const signup = new SignupPage(page);

    const email = generateEmail();

await signup.openSignup(email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");

    await signup.clickSignup();

   await expect(signup.passwordRequired).toBeVisible();
await expect(signup.confirmPasswordRequired).toBeVisible();

});

test('TC_SIGNUP_04 - Confirm Password Required', async ({ page }) => {

    const signup = new SignupPage(page);

    const email = generateEmail();

await signup.openSignup(email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");
    await signup.fillPassword("Anisa@2005");

    await signup.clickSignup();

    await expect(signup.confirmPasswordRequired).toBeVisible();

});

test('TC_SIGNUP_05 - Password Mismatch', async ({ page }) => {

    const signup = new SignupPage(page);
const email = generateEmail();

await signup.openSignup(email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");
    await signup.fillPassword("Anisa@2005");
    await signup.fillConfirmPassword("Anisa@1234");

    await signup.clickSignup();

    await expect(signup.passwordMismatch).toBeVisible();

});


test('TC_SIGNUP_06 - Weak Password', async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup(data.signup.email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");

    await signup.fillPassword("12345");

    await expect(page.getByText(/uppercase/i)).toBeVisible();
    await expect(page.getByText(/lowercase/i)).toBeVisible();
    await expect(page.getByText(/special/i)).toBeVisible();

});


test('TC_SIGNUP_07 - Invalid Mobile Number', async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup(data.signup.email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");

    await signup.fillMobile("123");

    await signup.fillPassword("Anisa@2005");
    await signup.fillConfirmPassword("Anisa@2005");

    await signup.acceptTerms();

    await signup.clickSignup();

    await expect(page.getByText(/phone|mobile/i)).toBeVisible();

});


test('TC_SIGNUP_08 - Terms Required', async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup(data.signup.email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");

    await signup.fillPassword("Anisa@2005");
    await signup.fillConfirmPassword("Anisa@2005");

    // Don't accept terms

    await signup.clickSignup();

    await expect(page.getByText(/terms/i)).toBeVisible();

});


test('TC_SIGNUP_09 - Password Visibility Toggle', async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup(data.signup.email);

    await signup.fillFirstName("Anisa");
    await signup.fillLastName("A");
    await signup.fillMobile("9876543210");

    await signup.fillPassword("Anisa@2005");

    await expect(signup.password).toHaveAttribute('type', 'password');

    await signup.togglePassword();

    await expect(signup.password).toHaveAttribute('type', 'text');

});


test('TC_SIGNUP_10 - First Name Rejects Numbers', async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup(data.signup.email);

    await signup.fillFirstName("Anisa123@");

    await signup.fillLastName("A");

    await signup.fillMobile("9876543210");

    await signup.fillPassword("Anisa@2005");

    await signup.fillConfirmPassword("Anisa@2005");

    await signup.acceptTerms();

    await signup.clickSignup();

    await expect(page.getByText(/first name/i)).toBeVisible();

});