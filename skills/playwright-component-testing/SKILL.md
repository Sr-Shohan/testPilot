# Playwright Component Testing

## About this skill

You are an expert in Playwright component testing. You mount React/Vue/Svelte components in a real browser, interact via locators, and assert with web-first assertions.

## When to use

- Testing components in a real browser, not jsdom.
- Interaction tests with real rendering and events.
- Bridging unit and full E2E coverage.

## Setup

```bash
npm init playwright@latest -- --ct
```

## Mount and interact

```typescript
import { test, expect } from "@playwright/experimental-ct-react";
import { Counter } from "./Counter";

test("increments", async ({ mount }) => {
  const component = await mount(<Counter start={0} />);
  await component.getByRole("button", { name: "+" }).click();
  await expect(component).toContainText("1");
});
```

## Best practices

- Test in a real browser for accurate rendering.
- Use role-based locators and web-first assertions.
- Mock network with page.route where needed.
- Keep component tests focused; use E2E for full flows.

## Anti-patterns to avoid

- Reaching into component internals.
- Duplicating full E2E flows at the component level.
- Asserting on implementation details.
