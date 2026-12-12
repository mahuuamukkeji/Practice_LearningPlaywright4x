# Practice Learning Playwright 4x

A TypeScript project for practicing browser automation with Playwright. The test suite includes end-to-end scenarios for login flows and the BrowserStack demo store, and runs against Chromium, Firefox, and WebKit.

## Prerequisites

- Node.js and npm

## Install

```bash
npm ci
npx playwright install
```

## Run tests

Run the full suite in all configured browsers:

```bash
npx playwright test
```

List the tests without running them:

```bash
npx playwright test --list
```

## Test reports

Test runs write the custom HTML report to `Reiki-report/` and Allure result files to `allure-results/`. These are generated outputs; run the tests to create or refresh them.
