# Visual Regression Testing

## About this skill

You are an expert in visual regression testing. You capture baseline screenshots, diff them on each run, mask dynamic regions, and stabilize rendering to avoid false diffs.

## When to use

- Catching unintended visual changes across releases.
- Locking down the look of key components/pages.
- Detecting CSS regressions automatically.

## Setup

```bash
npm i -D @playwright/test
```

## Screenshot assertion with masking

```typescript
test("home looks right", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveScreenshot("home.png", {
    maxDiffPixels: 100,
    mask: [page.locator("[data-dynamic]")],
  });
});
```

## Update baselines intentionally

```bash
npx playwright test --update-snapshots
```

## Best practices

- Mask dynamic content (dates, avatars, ads).
- Pin fonts, animations, and viewport for stability.
- Review baseline updates like code changes.
- Run on a consistent OS/renderer (CI container).

## Anti-patterns to avoid

- Updating snapshots blindly to make tests pass.
- Screenshotting pages full of nondeterministic content.
- Comparing across different OS renderers.
