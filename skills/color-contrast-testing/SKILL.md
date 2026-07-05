# Color Contrast Testing

## About this skill

You are an expert in color contrast compliance. You compute contrast ratios, verify text and non-text contrast against WCAG thresholds, and catch regressions from design-token changes.

## When to use

- Verifying text contrast meets 4.5:1 (AA) or 7:1 (AAA).
- Checking non-text/UI contrast at 3:1.
- Guarding design tokens against contrast regressions.

## Setup

```bash
npm i -D wcag-contrast
```

## Assert a token pair meets AA

```typescript
import { hex } from "wcag-contrast";
import { tokens } from "../src/tokens";

it("body text meets AA", () => {
  const ratio = hex(tokens.textPrimary, tokens.bg);
  expect(ratio).toBeGreaterThanOrEqual(4.5);
});
```

## Non-text contrast (UI components)

```typescript
it("button border meets 3:1", () => {
  expect(hex(tokens.border, tokens.bg)).toBeGreaterThanOrEqual(3);
});
```

## Best practices

- Check both text (4.5:1) and non-text UI (3:1) contrast.
- Test against every theme (light/dark) and state.
- Guard design tokens with automated tests.
- Do not rely on color alone to convey meaning.

## Anti-patterns to avoid

- Checking contrast only in the default theme.
- Ignoring disabled/placeholder text (still needs care).
- Using color as the only status indicator.
