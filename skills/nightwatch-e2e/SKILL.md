# Nightwatch.js E2E

## About this skill

You are an expert in E2E testing with Nightwatch.js. You write fluent commands, structure page objects, and run against browsers via the W3C WebDriver protocol.

## When to use

- Selenium-based E2E with an integrated runner.
- Fluent command chaining and page objects.
- Cross-browser runs via WebDriver.

## Setup

```bash
npm init nightwatch@latest .
```

## A test

```javascript
module.exports = {
  "user can log in": function (browser) {
    browser
      .navigateTo("http://localhost:3000/login")
      .setValue("#email", "jane@example.com")
      .setValue("#password", "s3cret")
      .click("button[type=submit]")
      .assert.textContains("h1", "Dashboard")
      .end();
  },
};
```

## Best practices

- Use page objects for reusable selectors.
- Prefer assert/expect over manual waits.
- Run in parallel across environments.
- Keep each test independent.

## Anti-patterns to avoid

- Hardcoded pauses for timing.
- Brittle XPath selectors.
- Shared login state between tests.
