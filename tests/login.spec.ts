import { test } from '../fixtures/baseFixture';


test.describe('Login Feature Tests', () => {

  test('Verify valid login', async ({ login }) => {
    await login.loginWithValidCredentials();
  });

  test('Verify page title after successful login', async ({ login }) => {
    await login.loginWithValidCredentials();
    await login.verifyHomePageTitle();
  });

  test('Verify URL after successful login', async ({ login }) => {
    await login.loginWithValidCredentials();
    await login.verifyHomePageUrl();
  });

  test('Verify user can log out successfully', async ({ login }) => {
    await login.loginWithValidCredentials();
    await login.logout();
  });

  test('Verify login with invalid username', async ({ login }) => {
    await login.loginWithInvalidUsername();
  });

  test('Verify login with invalid password', async ({ login }) => {
    await login.loginWithInvalidPassword();
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

});
