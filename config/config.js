/**
 * config.js — Central configuration for rft_ExacTrack test suite.
 *
 * Supports multiple environments: qa, staging, prod
 * Active environment is selected via ENV variable (defaults to 'qa').
 *
 * Usage:
 *   ENV=qa        npx playwright test   → runs against QA
 *   ENV=staging   npx playwright test   → runs against Staging
 *   ENV=prod      npx playwright test   → runs against Production
 */

// ─── Environment Selection ────────────────────────────────────────────────────

const ENV = process.env.ENV || 'qa';

/**
 * Base URLs for each supported environment.
 * Add a new key here when a new environment is provisioned.
 */
const environments = {
  qa: {
    baseURL: 'https://rftcloud-qa.com',
  },
  staging: {
    baseURL: process.env.STAGING_URL || '',
  },
  prod: {
    baseURL: process.env.PROD_URL || '',
  },
};

// Fail fast if an unsupported ENV value is passed
if (!environments[ENV]) {
  throw new Error(`Unknown ENV "${ENV}". Valid options are: ${Object.keys(environments).join(', ')}`);
}

// ─── Config Object ────────────────────────────────────────────────────────────

const config = {

  /** Currently active environment name (e.g., 'qa') */
  env: ENV,

  /** Base URL for the active environment */
  baseURL: environments[ENV].baseURL,

  /**
   * User credentials grouped by role.
   * Override via environment variables in CI/CD to keep secrets out of code.
   */
  users: {

    /** Super Admin (Root) — highest privilege, full system access */
    superAdmin: {
      email:    process.env.SUPER_ADMIN_EMAIL    || 'superadmin20@yopmail.com',
      password: process.env.SUPER_ADMIN_PASSWORD || 'Test123@',
      role:     'superAdmin',
    },

    /** Site Admin — administrative access */
    siteAdmin: {
      email:    process.env.SITE_ADMIN_EMAIL    || 'siteadmin1@yopmail.com',
      password: process.env.SITE_ADMIN_PASSWORD || 'Test123@',
      role:     'siteAdmin',
    },

    /** Customer Admin — customer-level admin access */
    customerAdmin: {
      email:    process.env.CUSTOMER_ADMIN_EMAIL    || 'customeradmin20@yopmail.com',
      password: process.env.CUSTOMER_ADMIN_PASSWORD || 'Test123@',
      role:     'customerAdmin',
    },

    /** Customer User — standard customer access */
    customerUser: {
      email:    process.env.CUSTOMER_USER_EMAIL    || 'customeruser20@yopmail.com',
      password: process.env.CUSTOMER_USER_PASSWORD || 'Test123@',
      role:     'customerUser',
    },

    /** Read Only — view-only access, no edit permissions */
    readOnly: {
      email:    process.env.READ_ONLY_EMAIL    || 'readonly20@yopmail.com',
      password: process.env.READ_ONLY_PASSWORD || 'Test1234@',
      role:     'readOnly',
    },

  },

  /** Application URL paths — appended to baseURL at runtime */
  urls: {
    login:     '/login',
    dashboard: '/dashboard',
    admin:     '/admin',
    profile:   '/profile',
  },

  /** Timeout values in milliseconds */
  timeouts: {
    default:    30000,   // Global default timeout
    navigation: 15000,   // Page navigation
    element:     5000,   // Waiting for element visibility
    api:        10000,   // API response wait
  },
};

module.exports = config;
