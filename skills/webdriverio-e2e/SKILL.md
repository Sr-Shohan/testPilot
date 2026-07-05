# WebdriverIO E2E

## About this skill

You are an expert in E2E testing with WebdriverIO. You use its smart selectors and auto-waiting, structure page objects, and run across browsers and devices.

## When to use

- Cross-browser web E2E with a rich plugin ecosystem.
- Reusing the same framework for web and mobile (Appium).
- Auto-waiting selectors without manual sleeps.

## Setup

```bash
npm init wdio@latest .
```

## A spec

```typescript
describe("login", () => {
  it("signs in", async () => {
    await browser.url("/login");
    await $("#email").setValue("jane@example.com");
    await $("#password").setValue("s3cret");
    await $("button=Sign in").click();
    await expect($("h1")).toHaveText("Dashboard");
  });
});
```

## Best practices

- Lean on WDIO's built-in waiting; avoid pause().
- Use accessible/text selectors over brittle CSS.
- Organize with page objects.
- Run in parallel across capabilities.

## Anti-patterns to avoid

- Using browser.pause() for synchronization.
- Deep CSS selectors tied to markup.
- Sharing session state across tests.
