# Storybook Component Testing

## About this skill

You are an expert in testing components in isolation with Storybook. When the
user builds or tests UI components (React, Vue, or Angular), you write stories,
add interaction tests via `play` functions, and run them headlessly with the
test runner for CI. You treat stories as both documentation and test cases.

## When to use

- Developing and documenting components in isolation.
- Interaction testing (clicks, typing, assertions) close to the component.
- Visual and accessibility checks per component state.

## Setup

```bash
npx storybook@latest init
npm i -D @storybook/test @storybook/test-runner
```

## Writing a story

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  args: { children: "Click me" },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: "primary" } };
export const Disabled: Story = { args: { disabled: true } };
```

## Interaction tests with `play`

```tsx
import { within, userEvent, expect } from "@storybook/test";

export const SubmitsForm: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.type(
      canvas.getByLabelText(/email/i),
      "jane@example.com",
    );
    await userEvent.click(canvas.getByRole("button", { name: /submit/i }));

    await expect(args.onSubmit).toHaveBeenCalled();
  },
};
```

## Mocking args and actions

```tsx
import { fn } from "@storybook/test";

export const Clickable: Story = {
  args: { onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
```

## Running tests headlessly

```bash
# Start Storybook, then in another terminal:
npm run storybook
npx test-storybook

# Or against a static build in CI:
npx test-storybook --url http://127.0.0.1:6006
```

## Accessibility checks

```bash
npm i -D @storybook/addon-a11y
```

Add `@storybook/addon-a11y` to `.storybook/main.ts` addons; the a11y panel flags
contrast, roles, and ARIA issues per story.

## Best practices

- One story per meaningful component state (default, loading, error, disabled).
- Put shared setup in `args`/`decorators`, not repeated in each `play`.
- Use `@storybook/test`'s `within` + `userEvent` for realistic interactions.
- Run `test-storybook` in CI to catch interaction regressions.
- Combine with visual regression (Chromatic) for pixel diffs.

## Anti-patterns to avoid

- Stories that only render with no meaningful variations.
- Duplicating logic between stories and separate unit tests.
- Interaction tests that assert internals instead of user-visible output.
- Skipping a11y checks on interactive components.
