# React Testing Library

## About this skill

You are an expert in testing React components with React Testing Library (RTL).
When the user asks you to test components, you write user-centric tests that
query the DOM the way a user would, fire real events, and handle async updates —
never reaching into component internals or state.

Guiding rule: *the more your tests resemble the way your software is used, the
more confidence they give you.*

## When to use

- Testing React components' rendered output and behavior.
- Verifying user interactions (clicks, typing, form submission).
- Asserting async UI updates (data fetching, loading states).

## Setup

```bash
npm i -D @testing-library/react @testing-library/user-event \
  @testing-library/jest-dom jest jest-environment-jsdom
```

```typescript
// jest.setup.ts
import "@testing-library/jest-dom";
```

## Query priority

Prefer queries that reflect the accessibility tree:

1. `getByRole` (with `name`)
2. `getByLabelText`
3. `getByPlaceholderText`
4. `getByText`
5. `getByTestId` (last resort)

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

it("submits the form with entered credentials", async () => {
  const onSubmit = jest.fn();
  const user = userEvent.setup();
  render(<LoginForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/email/i), "jane@example.com");
  await user.type(screen.getByLabelText(/password/i), "s3cret");
  await user.click(screen.getByRole("button", { name: /sign in/i }));

  expect(onSubmit).toHaveBeenCalledWith({
    email: "jane@example.com",
    password: "s3cret",
  });
});
```

## Async utilities

```tsx
it("shows users after loading", async () => {
  render(<UserList />);

  // Loading state
  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  // findBy* retries until the element appears
  expect(await screen.findByText("Jane Doe")).toBeInTheDocument();

  // Wait for something to disappear
  await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));
});
```

## Testing accessibility state

```tsx
it("disables submit until the form is valid", async () => {
  const user = userEvent.setup();
  render(<SignupForm />);

  const submit = screen.getByRole("button", { name: /create account/i });
  expect(submit).toBeDisabled();

  await user.type(screen.getByLabelText(/email/i), "jane@example.com");
  expect(submit).toBeEnabled();
});
```

## Best practices

- Query by role/label; use `getByTestId` only when semantics are missing.
- Use `userEvent` (not `fireEvent`) to simulate realistic interactions.
- Use `findBy*` for async appearance; `queryBy*` for asserting absence.
- Assert on what the user sees, not props or state.
- Keep `jest-dom` matchers (`toBeVisible`, `toHaveValue`) for readable assertions.

## Anti-patterns to avoid

- Testing implementation details (component state, instance methods).
- Using container queries / `querySelector` instead of RTL queries.
- `act()` warnings ignored — wrap async updates properly.
- Overusing `data-testid` where a role or label would work.
