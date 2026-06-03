/**
 * LoginPage.js — Page Object for the ExacTrack Login page.
 *
 * Login is a TWO-STEP flow:
 *   Step 1 — Enter email  → click "Next"
 *   Step 2 — Enter password → click "Log In"
 *
 * Extends: BasePage
 * Locators: LoginLocators
 */

const { BasePage }  = require('./BasePage');
const LoginLocators = require('../locators/LoginLocators');
const config        = require('../config/config');

class LoginPage extends BasePage {

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
  }

  // ─── Navigation ───────────────────────────────────────────────────────────

  /**
   * Open the login page and wait for the email input to be rendered.
   * MUI (React) app continues rendering after networkidle, so we explicitly
   * wait for the email field instead of relying on networkidle alone.
   */
  async navigate() {
    console.log(`\n[LOGIN PAGE] Navigating to login page...`);
    await super.navigate(config.urls.login);
    await this.waitForElement(LoginLocators.emailInput);
    console.log(`[LOGIN PAGE] Login page is ready`);
  }

  // ─── Core Login Flow ──────────────────────────────────────────────────────

  /**
   * Complete the full two-step login with given credentials.
   *
   * Step 1: Enter email → click "Next"
   * Step 2: Enter password → click "Log In"
   *
   * @param {string} email    - User's email address
   * @param {string} password - User's password
   */
  async login(email, password) {
    console.log(`\n[LOGIN] Starting login for: ${email}`);

    // Step 1 — Email
    console.log(`[LOGIN] Step 1: Entering email...`);
    await this.fill(LoginLocators.emailInput, email);
    await this.click(LoginLocators.nextButton);

    // Step 2 — Password
    console.log(`[LOGIN] Step 2: Entering password...`);
    await this.waitForElement(LoginLocators.passwordInput);
    await this.fill(LoginLocators.passwordInput, password);
    await this.click(LoginLocators.loginButton);

    await this.waitForPageLoad();
    console.log(`[LOGIN] Login attempt complete. Current URL: ${this.page.url()}`);
  }

  // ─── Role-Based Login Shortcuts ───────────────────────────────────────────

  /**
   * Login as Super Admin using credentials from config.
   */
  async loginAsSuperAdmin() {
    console.log(`[LOGIN] Logging in as SUPER ADMIN`);
    await this.login(config.users.superAdmin.email, config.users.superAdmin.password);
  }

  /**
   * Login as Site Admin using credentials from config.
   */
  async loginAsSiteAdmin() {
    console.log(`[LOGIN] Logging in as SITE ADMIN`);
    await this.login(config.users.siteAdmin.email, config.users.siteAdmin.password);
  }

  /**
   * Login as Customer Admin using credentials from config.
   */
  async loginAsCustomerAdmin() {
    console.log(`[LOGIN] Logging in as CUSTOMER ADMIN`);
    await this.login(config.users.customerAdmin.email, config.users.customerAdmin.password);
  }

  /**
   * Login as Customer User using credentials from config.
   */
  async loginAsCustomerUser() {
    console.log(`[LOGIN] Logging in as CUSTOMER USER`);
    await this.login(config.users.customerUser.email, config.users.customerUser.password);
  }

  /**
   * Login as Read Only user using credentials from config.
   */
  async loginAsReadOnly() {
    console.log(`[LOGIN] Logging in as READ ONLY USER`);
    await this.login(config.users.readOnly.email, config.users.readOnly.password);
  }

  // ─── Step-Level Actions ───────────────────────────────────────────────────

  /**
   * Fill only the email field and click "Next" (Step 1 only).
   * Useful for testing invalid email / step-1 error scenarios.
   * @param {string} email
   */
  async submitEmail(email) {
    console.log(`[LOGIN] Submitting email (Step 1 only): ${email}`);
    await this.fill(LoginLocators.emailInput, email);
    await this.click(LoginLocators.nextButton);
  }

  /**
   * Click "Forgot Password?" on Step 2.
   */
  async clickForgotPassword() {
    console.log(`[LOGIN] Clicking Forgot Password link`);
    await this.click(LoginLocators.forgotPasswordLink);
  }

  // ─── Verifications ────────────────────────────────────────────────────────

  /**
   * Check whether the email input (Step 1) is visible on the page.
   * @returns {Promise<boolean>}
   */
  async isEmailStepVisible() {
    console.log(`[LOGIN] Checking if email step (Step 1) is visible...`);
    return this.isVisible(LoginLocators.emailInput);
  }

  /**
   * Wait for the password input (Step 2) to appear and return true.
   * After clicking "Next", the app transitions — we must wait for the field.
   * Returns false if the field does not appear within the timeout.
   * @returns {Promise<boolean>}
   */
  async isPasswordStepVisible() {
    console.log(`[LOGIN] Checking if password step (Step 2) is visible...`);
    try {
      await this.waitForElement(LoginLocators.passwordInput, config.timeouts.navigation);
      return true;
    } catch {
      console.log(`[LOGIN] Password step did NOT appear within timeout`);
      return false;
    }
  }

  /**
   * Get the error message text shown after a failed login attempt.
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    console.log(`[LOGIN] Reading error message...`);
    return this.getText(LoginLocators.errorMessage);
  }
}

module.exports = { LoginPage };
