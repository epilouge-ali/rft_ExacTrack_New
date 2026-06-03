/**
 * BasePage.js — Abstract base class for all Page Object classes.
 *
 * Contains reusable wrapper methods for common Playwright interactions
 * such as navigation, clicks, form fills, and element visibility checks.
 *
 * Every page class in this project MUST extend BasePage.
 * Console logs are built-in — every action is automatically logged.
 */

class BasePage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright Page instance injected via fixture
   */
  constructor(page) {
    this.page = page;
  }

  // ─── Navigation ───────────────────────────────────────────────────────────

  /**
   * Navigate to a URL path and wait for the page to fully load.
   * @param {string} path - Relative URL path (e.g., '/login')
   */
  async navigate(path) {
    console.log(`[NAVIGATE] Going to: ${path}`);
    await this.page.goto(path);
    await this.waitForPageLoad();
    console.log(`[NAVIGATE] Page loaded: ${this.page.url()}`);
  }

  /**
   * Wait until the network is idle (no pending requests).
   * Used after navigation or form submissions.
   */
  async waitForPageLoad() {
    console.log(`[WAIT] Waiting for page to reach networkidle...`);
    await this.page.waitForLoadState('networkidle');
    console.log(`[WAIT] Page is ready`);
  }

  // ─── Element Interactions ─────────────────────────────────────────────────

  /**
   * Wait for an element to become visible, then click it.
   * @param {string} selector - CSS or data-testid selector
   */
  async click(selector) {
    console.log(`[CLICK] Clicking element: ${selector}`);
    await this.waitForElement(selector);
    await this.page.click(selector);
    console.log(`[CLICK] Clicked successfully: ${selector}`);
  }

  /**
   * Clear an input field and type the given value.
   * Password fields are masked in logs for security.
   * @param {string} selector - Input element selector
   * @param {string} value    - Text to enter
   */
  async fill(selector, value) {
    const isPasswordField = selector.includes('password') || selector.includes('Password');
    const displayValue    = isPasswordField ? '********' : value;
    console.log(`[FILL] Filling "${selector}" with: ${displayValue}`);
    await this.waitForElement(selector);
    await this.page.fill(selector, value);
    console.log(`[FILL] Field filled successfully`);
  }

  // ─── Waits ────────────────────────────────────────────────────────────────

  /**
   * Wait for an element to be visible in the DOM.
   * @param {string} selector       - Element selector
   * @param {number} [timeout=5000] - Max wait time in milliseconds
   */
  async waitForElement(selector, timeout = 5000) {
    console.log(`[WAIT] Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
    console.log(`[WAIT] Element is visible: ${selector}`);
  }

  // ─── Assertions & Getters ─────────────────────────────────────────────────

  /**
   * Return the trimmed text content of a visible element.
   * @param {string} selector - Element selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    console.log(`[GET TEXT] Reading text from: ${selector}`);
    await this.waitForElement(selector);
    const text = await this.page.textContent(selector);
    console.log(`[GET TEXT] Text found: "${text.trim()}"`);
    return text.trim();
  }

  /**
   * Check whether an element is currently visible on the page.
   * Does NOT throw if the element is absent — returns false instead.
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>}
   */
  async isVisible(selector) {
    const visible = await this.page.locator(selector).isVisible();
    console.log(`[VISIBLE] "${selector}" → ${visible ? 'YES' : 'NO'}`);
    return visible;
  }

  /**
   * Get the current page <title>.
   * @returns {Promise<string>}
   */
  async getTitle() {
    const title = await this.page.title();
    console.log(`[PAGE TITLE] ${title}`);
    return title;
  }

  /**
   * Get the current full URL of the page.
   * @returns {string}
   */
  getURL() {
    const url = this.page.url();
    console.log(`[CURRENT URL] ${url}`);
    return url;
  }

  // ─── Utilities ────────────────────────────────────────────────────────────

  /**
   * Take a full-page screenshot and save it to test-results/.
   * @param {string} [name='screenshot'] - File name without extension
   */
  async takeScreenshot(name = 'screenshot') {
    const path = `test-results/${name}.png`;
    console.log(`[SCREENSHOT] Saving screenshot: ${path}`);
    await this.page.screenshot({ path, fullPage: true });
    console.log(`[SCREENSHOT] Saved: ${path}`);
  }
}

module.exports = { BasePage };
