
const { test, expect } = require('../fixtures');

// ─── Step 1 UI Validation ────────────────────────────────────────────────────

test.describe('Login — Step 1 (Email)', () => {

  test('should display email input on page load @smoke', async ({ loginPage }) => {
    // Step 1 should show the email field as the first interaction point
    const isVisible = await loginPage.isEmailStepVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should show password step after entering valid email @smoke', async ({ loginPage }) => {
    // Submitting a valid email should advance to Step 2 (password screen)
    await loginPage.submitEmail('superadmin20@yopmail.com');
    const isPasswordVisible = await loginPage.isPasswordStepVisible();
    expect(isPasswordVisible).toBeTruthy();
  });

});

// ─── Successful Login ────────────────────────────────────────────────────────

test.describe('Login — Successful Login', () => {

  test('Super Admin should login and reach dashboard @smoke', async ({ loginPage, page }) => {
    // Super Admin has full system access — must pass both login steps
    await loginPage.loginAsSuperAdmin();
    await expect(page).not.toHaveURL(/login/);
  });

  test('Site Admin should login and reach dashboard', async ({ loginPage, page }) => {
    // Site Admin login must complete both steps successfully
    await loginPage.loginAsSiteAdmin();
    await expect(page).not.toHaveURL(/login/);
  });

  test('Customer Admin should login and reach dashboard', async ({ loginPage, page }) => {
    // Customer Admin login must complete both steps successfully
    await loginPage.loginAsCustomerAdmin();
    await expect(page).not.toHaveURL(/login/);
  });

  test('Customer User should login and reach dashboard', async ({ loginPage, page }) => {
    // Customer User login must complete both steps successfully
    await loginPage.loginAsCustomerUser();
    await expect(page).not.toHaveURL(/login/);
  });

  test('Read Only user should login and reach dashboard', async ({ loginPage, page }) => {
    // TODO: verify readonly20@yopmail.com credentials in QA before enabling
    await loginPage.loginAsReadOnly();
    await expect(page).not.toHaveURL(/login/);
  });

});

// ─── Failed Login ─────────────────────────────────────────────────────────────

test.describe('Login — Failed Login', () => {

  test('should show error for wrong password', async ({ loginPage }) => {
    // Use a dedicated fake account — never use real accounts for failure tests
    // as parallel runs can cause account lockouts on the real users
    await loginPage.login('invaliduser@yopmail.com', 'WrongPass@99');
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toBeTruthy();
  });

  test('should stay on login page after failed attempt', async ({ loginPage, page }) => {
    // Use a dedicated fake account to avoid locking real user accounts
    await loginPage.login('invaliduser@yopmail.com', 'WrongPass@99');
    await expect(page).toHaveURL(/login/);
  });

});
