/**
 * dashboard.spec.js — Test suite for Dashboard page functionality.
 *
 * Covers:
 *  - Dashboard access and load verification for all five roles
 *  - Role-based element visibility (admin panel, system settings, user management)
 *  - Logout functionality and redirect verification
 *  - Sidebar toggle behavior
 */

const { test, expect } = require('../fixtures');

// ─── Role Access Matrix ───────────────────────────────────────────────────────
//
// Defines which dashboard elements each role should and should not see.
// Update this table when access rules change — tests below read from it.
//
//                       adminPanel  systemSettings  userManagement
const USERS = {
  superAdmin:    { adminPanel: true,  systemSettings: true,  userManagement: true  },
  siteAdmin:     { adminPanel: true,  systemSettings: false, userManagement: true  },
  customerAdmin: { adminPanel: true,  systemSettings: false, userManagement: true  },
  customerUser:  { adminPanel: false, systemSettings: false, userManagement: false },
  readOnly:      { adminPanel: false, systemSettings: false, userManagement: false },
};

// ─── Super Admin Tests ────────────────────────────────────────────────────────

test.describe('Dashboard — Super Admin', () => {

  test('dashboard should load successfully for super admin @smoke', async ({ superAdminDashboard }) => {
    const isLoaded = await superAdminDashboard.isDashboardLoaded();
    expect(isLoaded).toBeTruthy();
  });

  test('super admin should see the Admin Panel', async ({ superAdminDashboard }) => {
    const isVisible = await superAdminDashboard.isAdminPanelVisible();
    expect(isVisible).toBe(USERS.superAdmin.adminPanel);
  });

  test('super admin should see System Settings', async ({ superAdminDashboard }) => {
    // System Settings is exclusive to the super admin role
    const isVisible = await superAdminDashboard.isSystemSettingsVisible();
    expect(isVisible).toBe(USERS.superAdmin.systemSettings);
  });

  test('super admin should see User Management', async ({ superAdminDashboard }) => {
    const isVisible = await superAdminDashboard.isUserManagementVisible();
    expect(isVisible).toBe(USERS.superAdmin.userManagement);
  });
});

// ─── Site Admin Tests ─────────────────────────────────────────────────────────

test.describe('Dashboard — Site Admin', () => {

  test('dashboard should load successfully for site admin', async ({ siteAdminDashboard }) => {
    const isLoaded = await siteAdminDashboard.isDashboardLoaded();
    expect(isLoaded).toBeTruthy();
  });

  test('site admin should see the Admin Panel', async ({ siteAdminDashboard }) => {
    const isVisible = await siteAdminDashboard.isAdminPanelVisible();
    expect(isVisible).toBe(USERS.siteAdmin.adminPanel);
  });

  test('site admin should NOT see System Settings', async ({ siteAdminDashboard }) => {
    // System Settings is restricted to super admin only
    const isVisible = await siteAdminDashboard.isSystemSettingsVisible();
    expect(isVisible).toBe(USERS.siteAdmin.systemSettings);
  });

  test('site admin should see User Management', async ({ siteAdminDashboard }) => {
    const isVisible = await siteAdminDashboard.isUserManagementVisible();
    expect(isVisible).toBe(USERS.siteAdmin.userManagement);
  });
});

// ─── Customer Admin Tests ─────────────────────────────────────────────────────

test.describe('Dashboard — Customer Admin', () => {

  test('dashboard should load successfully for customer admin', async ({ customerAdminDashboard }) => {
    const isLoaded = await customerAdminDashboard.isDashboardLoaded();
    expect(isLoaded).toBeTruthy();
  });

  test('customer admin should see the Admin Panel', async ({ customerAdminDashboard }) => {
    // Admin access scoped to their customer account
    const isVisible = await customerAdminDashboard.isAdminPanelVisible();
    expect(isVisible).toBe(USERS.customerAdmin.adminPanel);
  });

  test('customer admin should NOT see System Settings', async ({ customerAdminDashboard }) => {
    const isVisible = await customerAdminDashboard.isSystemSettingsVisible();
    expect(isVisible).toBe(USERS.customerAdmin.systemSettings);
  });

  test('customer admin should see User Management', async ({ customerAdminDashboard }) => {
    // Scoped to managing users within their customer account
    const isVisible = await customerAdminDashboard.isUserManagementVisible();
    expect(isVisible).toBe(USERS.customerAdmin.userManagement);
  });
});

// ─── Customer User Tests ───────────────────────────────────────────────────────

test.describe('Dashboard — Customer User', () => {

  test('dashboard should load successfully for customer user', async ({ customerUserDashboard }) => {
    const isLoaded = await customerUserDashboard.isDashboardLoaded();
    expect(isLoaded).toBeTruthy();
  });

  test('customer user should NOT see the Admin Panel', async ({ customerUserDashboard }) => {
    const isVisible = await customerUserDashboard.isAdminPanelVisible();
    expect(isVisible).toBe(USERS.customerUser.adminPanel);
  });

  test('customer user should NOT see System Settings', async ({ customerUserDashboard }) => {
    const isVisible = await customerUserDashboard.isSystemSettingsVisible();
    expect(isVisible).toBe(USERS.customerUser.systemSettings);
  });

  test('customer user should NOT see User Management', async ({ customerUserDashboard }) => {
    const isVisible = await customerUserDashboard.isUserManagementVisible();
    expect(isVisible).toBe(USERS.customerUser.userManagement);
  });
});

// ─── Read Only Tests ───────────────────────────────────────────────────────────

test.describe('Dashboard — Read Only', () => {

  test('dashboard should load successfully for read only user', async ({ readOnlyDashboard }) => {
    const isLoaded = await readOnlyDashboard.isDashboardLoaded();
    expect(isLoaded).toBeTruthy();
  });

  test('read only user should NOT see the Admin Panel', async ({ readOnlyDashboard }) => {
    const isVisible = await readOnlyDashboard.isAdminPanelVisible();
    expect(isVisible).toBe(USERS.readOnly.adminPanel);
  });

  test('read only user should NOT see System Settings', async ({ readOnlyDashboard }) => {
    const isVisible = await readOnlyDashboard.isSystemSettingsVisible();
    expect(isVisible).toBe(USERS.readOnly.systemSettings);
  });

  test('read only user should NOT see User Management', async ({ readOnlyDashboard }) => {
    const isVisible = await readOnlyDashboard.isUserManagementVisible();
    expect(isVisible).toBe(USERS.readOnly.userManagement);
  });
});

// ─── Logout Tests ──────────────────────────────────────────────────────────────

test.describe('Dashboard — Logout', () => {

  test('customer user should be redirected to login page after logout', async ({ customerUserDashboard, page }) => {
    await customerUserDashboard.logout();
    await expect(page).toHaveURL(/login/);
  });

  test('site admin should be redirected to login page after logout', async ({ siteAdminDashboard, page }) => {
    await siteAdminDashboard.logout();
    await expect(page).toHaveURL(/login/);
  });
});

// ─── Sidebar Tests ─────────────────────────────────────────────────────────────

test.describe('Dashboard — Sidebar', () => {

  test('sidebar should be visible on dashboard load', async ({ customerUserDashboard }) => {
    const isVisible = await customerUserDashboard.isSidebarVisible();
    expect(isVisible).toBeTruthy();
  });
});
