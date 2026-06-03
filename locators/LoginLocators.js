
const LoginLocators = {

  // ─── Step 1: Email ────────────────────────────────────────────────────────

  /** Email / username input field (Step 1) */
  emailInput: 'input[name="username"]',

  /** "Next" submit button — advances from email step to password step */
  nextButton: 'button[type="submit"]:has-text("Next")',

  // ─── Step 2: Password ─────────────────────────────────────────────────────

  /** Password input field (Step 2) */
  passwordInput: 'input[name="password"]',

  /** "Log In" submit button — final login submission */
  loginButton: 'button[type="submit"]:has-text("Log In")',

  /** Show/hide password toggle icon button */
  passwordToggle: 'button.MuiIconButton-sizeMd',

  /** "Remember me" checkbox */
  rememberMeCheckbox: 'input[type="checkbox"]',

  /** "Forgot Password?" link */
  forgotPasswordLink: 'button:has-text("Forgot Password?")',

  // ─── Feedback ─────────────────────────────────────────────────────────────

  /** Error/alert message shown on failed login */
  errorMessage: '.MuiAlert-message, [role="alert"]',

  // ─── Other ────────────────────────────────────────────────────────────────

  /** Back arrow to go from Step 2 back to Step 1 */
  backButton: 'a[aria-label="Go back"], button[aria-label="Go back"]',

  /** "Contact your Administrator" link */
  contactAdminLink: 'button:has-text("Contact your Administrator")',
};

module.exports = LoginLocators;
