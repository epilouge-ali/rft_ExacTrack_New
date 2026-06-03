/**
 * DashboardLocators.js — All element selectors for the Dashboard page.
 *
 * Keeping locators separate from page methods ensures:
 *  - A single place to update when the UI changes
 *  - Cleaner, more readable Page Object classes
 *
 * Update these selectors to match your actual application's HTML attributes.
 */

const DashboardLocators = {

  // ─── Header & Navigation ─────────────────────────────────────────────────

  /** Top navigation bar */
  navBar:              '[data-testid="navbar"]',

  /** Dashboard heading / title element */
  dashboardHeader:     '[data-testid="dashboard-header"]',

  /** User avatar / profile dropdown trigger */
  userProfileMenu:     '[data-testid="user-profile-menu"]',

  /** Logout button inside the profile dropdown */
  logoutButton:        '[data-testid="logout-button"]',

  // ─── Sidebar ─────────────────────────────────────────────────────────────

  /** Sidebar navigation panel */
  sidebar:             '[data-testid="sidebar"]',

  /** Button to collapse/expand the sidebar */
  sidebarToggle:       '[data-testid="sidebar-toggle"]',

  // ─── Main Content ─────────────────────────────────────────────────────────

  /** Main content / body area of the dashboard */
  mainContent:         '[data-testid="main-content"]',

  /** Statistics or summary cards panel */
  statsPanel:          '[data-testid="stats-panel"]',

  // ─── Role-Based Elements ──────────────────────────────────────────────────

  /**
   * Admin panel section — visible to admin and root users only.
   * Standard users should NOT see this element.
   */
  adminPanel:          '[data-testid="admin-panel"]',

  /**
   * User management section inside the admin panel.
   */
  userManagement:      '[data-testid="user-management"]',

  /**
   * System settings panel — visible to root user only.
   * Admin and standard users should NOT see this element.
   */
  systemSettings:      '[data-testid="system-settings"]',
};

module.exports = DashboardLocators;
