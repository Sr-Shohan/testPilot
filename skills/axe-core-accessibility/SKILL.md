# axe-core Accessibility Testing

## About this skill

You are an expert in automated accessibility testing with axe-core. You run axe against rendered components and pages, assert zero violations, and interpret WCAG rule results.

## When to use

- Adding automated a11y checks to component or E2E tests.
- Catching WCAG violations before release.
- Auditing a specific page or component for issues.

## Setup

```bash
npm i -D axe-core @axe-core/playwright jest-axe
```

## jest-axe on a component

```typescript
import { render } from "@testing-library/react";
import { axe } from "jest-axe";

it("has no a11y violations", async () => {
  const { container } = render(<LoginForm />);
  const results = await axe(container);
  expect(results.violations).toHaveLength(0);
});
```

## axe with Playwright

```typescript
import AxeBuilder from "@axe-core/playwright";

test("home page is accessible", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

## Best practices

- Run axe on key pages and reusable components.
- Scope scans to specific regions when triaging.
- Treat automated checks as a floor - add manual testing.
- Fail CI on new violations, baseline existing debt.

## Anti-patterns to avoid

- Assuming zero axe violations means fully accessible.
- Disabling rules instead of fixing the markup.
- Only testing after launch.
