# rft_ExacTrack — Playwright Test Automation

End-to-end test suite for the ExacTrack web application built using **Playwright** with a strict **Page Object Model (POM)** architecture.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | Browser automation & test runner |
| JavaScript (CommonJS) | Language |
| GitHub Actions | CI/CD pipeline |

---

## Project Structure

```
rft_ExacTrack/
│
├── config/
│   └── config.js               # User credentials, URLs, timeouts
│
├── locators/
│   ├── LoginLocators.js         # All selectors for Login page
│   └── DashboardLocators.js     # All selectors for Dashboard page
│
├── pages/
│   ├── BasePage.js              # Base class — shared browser interaction methods
│   ├── LoginPage.js             # Login page actions & verifications
│   └── DashboardPage.js         # Dashboard page actions & verifications
│
├── tests/
│   ├── fixtures/
│   │   └── index.js             # Custom fixtures (unauthenticated + per-role authenticated)
│   └── specs/
│       ├── login.spec.js        # Login test cases
│       └── dashboard.spec.js    # Dashboard test cases
│
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI workflow
│
├── playwright.config.js         # Playwright configuration
├── package.json
└── README.md
```

---

## Architecture — Page Object Model

```
Test Spec
   └── uses → Fixture
                 └── instantiates → Page Object  (pages/)
                                       └── uses → Locators  (locators/)
                                       └── uses → Config    (config/)
```

- **Locators** — only selectors, nothing else
- **Pages** — only methods using those locators, no raw selectors
- **Fixtures** — instantiate pages and handle auth setup per role
- **Specs** — only test logic, no locators or raw credentials

---

## User Roles

| Role | Access Level |
|------|-------------|
| `root` | Full system access — Dashboard + Admin Panel + System Settings |
| `admin` | Administrative access — Dashboard + Admin Panel (no System Settings) |
| `user` | Standard access — Dashboard only |

---

## Environments

| ENV value | Base URL |
|-----------|---------|
| `qa` (default) | https://rftcloud-qa.com |
| `staging` | https://rftcloud-staging.com |
| `prod` | https://rftcloud.com |

Select environment via the `ENV` variable:

```bash
ENV=qa        npx playwright test   # QA (default)
ENV=staging   npx playwright test   # Staging
ENV=prod      npx playwright test   # Production
```

## Configuration

All credentials are defined in `config/config.js`.
Override via environment variables for CI/CD:

```bash
ROOT_EMAIL=root@rftcloud-qa.com
ROOT_PASSWORD=yourpassword
ADMIN_EMAIL=admin@rftcloud-qa.com
ADMIN_PASSWORD=yourpassword
USER_EMAIL=user@rftcloud-qa.com
USER_PASSWORD=yourpassword
```

---

## Running Tests

```bash
# Install dependencies
npm install

# Install browsers (first time only)
npx playwright install

# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Open Playwright UI mode (best for debugging)
npm run test:ui

# Step-by-step debug mode
npm run test:debug

# View HTML report after test run
npm run report
```

### Run specific spec or project

```bash
# Run only login tests
npx playwright test login.spec.js

# Run only on Chromium
npx playwright test --project=chromium

# Run tests matching a keyword
npx playwright test --grep "admin"
```

---

## Adding New Pages

1. Add locators in `locators/YourPageLocators.js`
2. Create page class in `pages/YourPage.js` extending `BasePage`
3. Add fixture in `tests/fixtures/index.js` if auth setup is needed
4. Write specs in `tests/specs/yourpage.spec.js`

---

## CI/CD

Tests run automatically on every push and pull request to `main` via GitHub Actions.
HTML report is uploaded as a build artifact and retained for 30 days.
