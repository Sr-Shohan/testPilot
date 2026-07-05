# Playwright Accessibility

## About this skill

You are an expert at embedding accessibility checks in Playwright flows. You scan states mid-journey, attach violation reports, and use accessibility snapshots to verify structure.

## When to use

- Checking a11y at each step of an E2E journey.
- Attaching violation details to the test report.
- Verifying the accessibility tree structure.

## Setup

```bash
npm i -D @playwright/test @axe-core/playwright
```

## Scan a mid-flow state and attach results

```typescript
import AxeBuilder from "@axe-core/playwright";

test("checkout step is accessible", async ({ page }, testInfo) => {
  await page.goto("/checkout");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"]).analyze();
  await testInfo.attach("axe", { body: JSON.stringify(results.violations), contentType: "application/json" });
  expect(results.violations).toEqual([]);
});
```

## Accessibility snapshot

```typescript
const snapshot = await page.accessibility.snapshot();
expect(snapshot?.role).toBe("WebArea");
```

## Best practices

- Scan meaningful states, not just the initial load.
- Filter by WCAG tags to focus on conformance level.
- Attach violations to the report for triage.
- Exclude third-party embeds you cannot fix.

## Anti-patterns to avoid

- Scanning only the landing page of a flow.
- Failing on violations inside uncontrolled iframes.
- Ignoring attached reports.
