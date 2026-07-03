const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const data = require('../utils/testData');

test('TC_LOGIN_01 - Valid Login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.validUser.email);

    await login.clickContinue();

    await login.enterPassword(data.validUser.password);

    await login.clickLogin();

    await expect(page).toHaveURL(/.*dashboard|.*home/);

});

test('TC_LOGIN_02 - Invalid Password', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.invalidPassword.email);

    await login.clickContinue();

    await login.enterPassword(data.invalidPassword.password);

    await login.clickLogin();

    await expect(login.invalidLogin).toBeVisible();

});

test('TC_LOGIN_03 - Invalid Email Format', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail('abcgmail.com');

    await login.clickContinue();

    const message = await login.email.evaluate(el => el.validationMessage);

    expect(message).toContain('@');

});


test('TC_LOGIN_04 - Empty Email', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.clickContinue();

    await expect(login.emailRequired).toBeVisible();

});


test('TC_LOGIN_05 - Empty Password', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.validUser.email);

    await login.clickContinue();

    await login.clickLogin();

    await expect(login.passwordRequired).toBeVisible();

});

test('TC_LOGIN_06 - Password Visibility Toggle', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.validUser.email);
    await login.clickContinue();

    await login.enterPassword(data.validUser.password);

    // Initially password should be hidden
    await expect(login.password).toHaveAttribute('type', 'password');

    // Click eye icon
    await login.togglePassword();

    // Password should now be visible
    await expect(login.password).toHaveAttribute('type', 'text');

});


test('TC_LOGIN_07 - Forgot Password Navigation', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.validUser.email);
    await login.clickContinue();

    await login.forgotPassword.click();

    await expect(page).toHaveURL(/forgot-password/);

});


test('TC_LOGIN_08 - Session Persistence', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.login(
        data.validUser.email,
        data.validUser.password
    );

    // Wait until login finishes and dashboard/home is loaded
    await page.waitForURL(/dashboard|home/, { timeout: 15000 });

    await page.reload();

    // After refresh, user should still be on dashboard/home
    await expect(page).toHaveURL(/dashboard|home/);

});

test('TC_LOGIN_09 - Registered Email Opens Password Page', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.enterEmail(data.validUser.email);

    await login.clickContinue();

    await expect(login.password).toBeVisible();

});


test('TC_LOGIN_10 - Google Sign-In Button Visible', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await expect(login.googleButton).toBeVisible();

});
