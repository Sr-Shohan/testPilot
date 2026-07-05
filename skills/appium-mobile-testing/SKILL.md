# Appium Mobile Testing

## About this skill

You are an expert in mobile E2E testing with Appium. You automate native and hybrid apps on iOS and Android using accessibility ids, page objects, and device capabilities.

## When to use

- Automating native/hybrid iOS and Android apps.
- Sharing test logic across platforms.
- Running on emulators, simulators, or real devices.

## Setup

```bash
npm i -g appium
appium driver install uiautomator2
appium driver install xcuitest
```

## Session capabilities + a test (WebdriverIO)

```typescript
const caps = {
  platformName: "Android",
  "appium:automationName": "UiAutomator2",
  "appium:app": "/path/app.apk",
};
// after session start:
await $("~login_button").click();      // ~ = accessibility id
await expect($("~welcome")).toBeDisplayed();
```

## Best practices

- Prefer accessibility ids over XPath.
- Share flows across platforms via page objects.
- Test on real devices for critical flows.
- Handle permissions and app state resets.

## Anti-patterns to avoid

- Fragile absolute XPath locators.
- Assuming emulator behavior equals real devices.
- Not resetting app state between tests.
