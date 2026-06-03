/**
 * DashboardPage.js — Page Object for the Dashboard page.
 *
 * Encapsulates all user interactions and role-based verifications
 * on the main dashboard screen.
 *
 * Extends: BasePage
 * Locators: DashboardLocators
 */

const { BasePage }       = require('./BasePage');
const DashboardLocators  = require('../locators/DashboardLocators');
const config             = require('../config/config');

class DashboardPage extends BasePage {

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
  }

  // ─── Navigation ───────────────────────────────────────────────────────────

  /**
   * Navigate directly to the dashboard URL.
   */
  async navigate() {
    await super.navigate(config.urls.dashboard);
  }

  // ─── Load Verification ────────────────────────────────────────────────────

  /**
   * Verify the dashboard has loaded by checking the header element.
   * Use this after login to confirm a successful redirect.
   * @returns {Promise<boolean>}
   */
  async isDashboardLoaded() {
    return this.isVisible(DashboardLocators.dashboardHeader);
  }

  // ─── Profile & Logout ─────────────────────────────────────────────────────

  /**
   * Open the user profile dropdown menu.
   */
  async openProfileMenu() {
    await this.click(DashboardLocators.userProfileMenu);
  }

  /**
   * Log out the current user and wait for redirect to login page.
   */
  async logout() {
    await this.click(DashboardLocators.userProfileMenu);
    await this.click(DashboardLocators.logoutButton);
    await this.waitForPageLoad();
  }

  // ─── Sidebar ──────────────────────────────────────────────────────────────

  /**
   * Click the sidebar toggle button to open or close the sidebar.
   */
  async toggleSidebar() {
    await this.click(DashboardLocators.sidebarToggle);
  }

  /**
   * Check whether the sidebar panel is currently visible.
   * @returns {Promise<boolean>}
   */
  async isSidebarVisible() {
    return this.isVisible(DashboardLocators.sidebar);
  }

  // ─── Role-Based Visibility Checks ─────────────────────────────────────────

  /**
   * Check whether the Admin Panel section is visible.
   * Expected: TRUE for root and admin users, FALSE for standard users.
   * @returns {Promise<boolean>}
   */
  async isAdminPanelVisible() {
    return this.isVisible(DashboardLocators.adminPanel);
  }

  /**
   * Check whether the System Settings section is visible.
   * Expected: TRUE for root user only, FALSE for all others.
   * @returns {Promise<boolean>}
   */
  async isSystemSettingsVisible() {
    return this.isVisible(DashboardLocators.systemSettings);
  }

  /**
   * Check whether the User Management section is visible.
   * Expected: TRUE for admin and root users.
   * @returns {Promise<boolean>}
   */
  async isUserManagementVisible() {
    return this.isVisible(DashboardLocators.userManagement);
  }
}

module.exports = { DashboardPage };
