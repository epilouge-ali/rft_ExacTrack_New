/**
 * playwright.config.js — Playwright Test configuration for rft_ExacTrack.
 *
 * Docs: https://playwright.dev/docs/test-configuration
 */

// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const config = require('./config/config');

module.exports = defineConfig({

  /** Directory where test spec files are located */
  testDir: './tests/specs',

  /** Run all tests in parallel */
  fullyParallel: true,

  /** Fail the build on CI if test.only() is accidentally committed */
  forbidOnly: !!process.env.CI,

  /** Retry failed tests twice on CI, no retries locally */
  retries: process.env.CI ? 2 : 0,

  /** Limit parallel workers to 1 on CI to avoid resource contention */
  workers: process.env.CI ? 1 : undefined,

  /** Reporters: Allure (client sharing) + list output in terminal */
  reporter: [
    ['allure-playwright', {
      detail:      true,
      outputFolder: 'allure-results',
      suiteTitle:  true,
    }],
    ['list'],
  ],

  use: {
    /** Base URL driven by ENV variable — defaults to QA */
    baseURL: config.baseURL,

    /** Default timeout for each action (click, fill, etc.) */
    actionTimeout: config.timeouts.element,

    /** Collect trace on first retry — helpful for debugging failures */
    trace: 'on-first-retry',

    /** Screenshot only when a test fails */
    screenshot: 'only-on-failure',

    /** Save video on test failure */
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      /** Mobile viewport test using Chrome on Pixel 5 */
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
});
