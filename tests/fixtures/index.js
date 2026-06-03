/**
 * fixtures/index.js — Custom Playwright fixtures for rft_ExacTrack.
 *
 * Provides:
 *  - Unauthenticated fixture: loginPage
 *  - Pre-authenticated dashboard fixtures for all 5 user roles:
 *      superAdminDashboard, siteAdminDashboard, customerAdminDashboard,
 *      customerUserDashboard, readOnlyDashboard
 *
 * How to use in test files:
 *   const { test, expect } = require('../fixtures');
 *
 *   test('example', async ({ loginPage }) => { ... });
 *   test('super admin test', async ({ superAdminDashboard }) => { ... });
 */

const { test: base, expect } = require('@playwright/test');
const { LoginPage }          = require('../../pages/LoginPage');
const { DashboardPage }      = require('../../pages/DashboardPage');
const config                 = require('../../config/config');

// ─── Helper: perform login and return DashboardPage ───────────────────────────

/**
 * Internal helper to log in with given credentials and return DashboardPage.
 * @param {import('@playwright/test').Page} page
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<DashboardPage>}
 */
async function authenticateAs(page, credentials) {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(credentials.email, credentials.password);
  return new DashboardPage(page);
}

// ─── Extend base test with custom fixtures ────────────────────────────────────

const test = base.extend({

  // ─── Unauthenticated ────────────────────────────────────────────────────────

  /**
   * loginPage — Opens the login page without any authentication.
   * Use for login form UI tests and invalid-credential scenarios.
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await use(loginPage);
  },

  // ─── Authenticated Fixtures ─────────────────────────────────────────────────

  /**
   * superAdminDashboard — Pre-authenticated as Super Admin.
   * Highest privilege: full system + admin + customer access.
   */
  superAdminDashboard: async ({ page }, use) => {
    const dashboard = await authenticateAs(page, config.users.superAdmin);
    await use(dashboard);
  },

  /**
   * siteAdminDashboard — Pre-authenticated as Site Admin.
   * Administrative access across the platform.
   */
  siteAdminDashboard: async ({ page }, use) => {
    const dashboard = await authenticateAs(page, config.users.siteAdmin);
    await use(dashboard);
  },

  /**
   * customerAdminDashboard — Pre-authenticated as Customer Admin.
   * Admin-level access scoped to a specific customer account.
   */
  customerAdminDashboard: async ({ page }, use) => {
    const dashboard = await authenticateAs(page, config.users.customerAdmin);
    await use(dashboard);
  },

  /**
   * customerUserDashboard — Pre-authenticated as Customer User.
   * Standard customer-level access.
   */
  customerUserDashboard: async ({ page }, use) => {
    const dashboard = await authenticateAs(page, config.users.customerUser);
    await use(dashboard);
  },

  /**
   * readOnlyDashboard — Pre-authenticated as Read Only user.
   * View-only access — no create, edit, or delete permissions.
   */
  readOnlyDashboard: async ({ page }, use) => {
    const dashboard = await authenticateAs(page, config.users.readOnly);
    await use(dashboard);
  },

});

// Re-export expect so test files only need one import
module.exports = { test, expect };
