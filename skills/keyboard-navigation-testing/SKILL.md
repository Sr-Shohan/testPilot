# Keyboard Navigation Testing

## About this skill

You are an expert in keyboard accessibility. You verify every interactive element is reachable and operable by keyboard, focus order is logical, focus is visible, and modals trap and restore focus correctly.

## When to use

- Ensuring all functionality works without a mouse.
- Testing modal focus traps and focus restoration.
- Validating skip links and logical tab order.

## Setup

```bash
npm i -D @testing-library/user-event
```

## Tab order and activation (Testing Library)

```typescript
import userEvent from "@testing-library/user-event";

it("opens the menu with keyboard", async () => {
  const user = userEvent.setup();
  render(<Nav />);
  await user.tab();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("menu")).toBeVisible();
});
```

## Focus trap check in a modal

```typescript
test("modal traps focus", async ({ page }) => {
  await page.getByRole("button", { name: "Open" }).click();
  await page.keyboard.press("Tab");
  const focused = await page.evaluate(() => document.activeElement?.closest("[role=dialog]") !== null);
  expect(focused).toBe(true);
});
```

## Best practices

- Verify a visible focus indicator on every control.
- Ensure modals trap focus and restore it on close.
- Provide a skip-to-content link.
- Match DOM order to visual order.

## Anti-patterns to avoid

- Removing focus outlines with outline: none and no replacement.
- Using div/span with click handlers and no keyboard support.
- Positive tabindex values that scramble focus order.
