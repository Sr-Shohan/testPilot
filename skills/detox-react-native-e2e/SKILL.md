# Detox React Native E2E

## About this skill

You are an expert in React Native E2E testing with Detox. You use testID matchers and Detox's automatic synchronization to write fast, flake-resistant device tests.

## When to use

- E2E testing React Native apps on device/simulator.
- Avoiding flakiness via gray-box synchronization.
- Running mobile E2E in CI.

## Setup

```bash
npm i -D detox
npx detox init
```

## A Detox test

```javascript
describe("login", () => {
  beforeAll(async () => await device.launchApp());

  it("signs in", async () => {
    await element(by.id("email")).typeText("jane@example.com");
    await element(by.id("password")).typeText("s3cret");
    await element(by.id("submit")).tap();
    await expect(element(by.id("welcome"))).toBeVisible();
  });
});
```

## Best practices

- Add testID props to components for stable matchers.
- Let Detox synchronization replace manual waits.
- Reset app state with device.launchApp per suite.
- Run on both iOS and Android in CI.

## Anti-patterns to avoid

- Matching by text that changes with locale.
- Manual sleeps that defeat synchronization.
- Sharing state across tests.
