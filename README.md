# Tourism Playwright E2E Test Suite

Automated end-to-end tests for the Tourism web application using [Playwright](https://playwright.dev/).

## Prerequisites

- Node.js 20+ (LTS)
- Tourism web application running locally (default `http://localhost:5174`) or accessible via `BASE_URL`

## Local Setup & Execution

```bash
npm ci
npx playwright install
```

Run tests:

```bash
# Run all tests across Chromium, Firefox, and WebKit
npm test

# Run Chromium only
npm run test:chromium

# Run against a custom/staging URL
BASE_URL=https://your-staging-url.example.com npm test

# View HTML report
npm run test:report
```

## CI/CD Pipeline (GitHub Actions)

Workflow file: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

- **Triggers:** `push` / `pull_request` on `main` and `master`, plus manual `workflow_dispatch` (with optional `base_url` and `browser` inputs).
- **Target URL configuration:** Set `BASE_URL` as a GitHub Repository Variable (`Settings -> Secrets and variables -> Actions -> Variables`) or Secret so CI tests run against your staging/deployed app.
- **Artifacts:** Uploads `playwright-report` on every run (30-day retention) and `test-results/` (traces, screenshots, videos, JUnit XML) on failure (14-day retention).
