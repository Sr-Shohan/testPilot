# BrowserStack Cross-Browser

## About this skill

You are an expert at running tests on BrowserStack. You configure capabilities for real browsers/devices, run Playwright/Selenium against the cloud grid, and report status back.

## When to use

- Testing on real browsers/devices you do not own.
- Expanding cross-browser coverage in CI.
- Debugging platform-specific issues with video/logs.

## Setup

```bash
npm i -D browserstack-node-sdk
```

## Capabilities (Selenium)

```javascript
const caps = {
  "bstack:options": { os: "Windows", osVersion: "11", browserName: "Edge" },
};
// connect the WebDriver to hub-cloud.browserstack.com with caps
```

## Run Playwright on BrowserStack

```bash
npx browserstack-node-sdk playwright test
```

## Best practices

- Prioritize the browsers/devices your analytics show.
- Store credentials in CI secrets.
- Mark test status via the API for dashboards.
- Use local tunneling to test internal environments.

## Anti-patterns to avoid

- Testing every conceivable browser combination.
- Hardcoding access keys in the repo.
- Ignoring session video/logs when debugging.
