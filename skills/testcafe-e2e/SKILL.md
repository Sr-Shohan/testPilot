# TestCafe E2E

## About this skill

You are an expert in E2E testing with TestCafe. You write tests with its selector/assertion API, rely on automatic waiting, and run across browsers with no external drivers.

## When to use

- Fast setup E2E with no WebDriver dependency.
- Built-in smart assertions with auto-retry.
- Running tests in any installed browser.

## Setup

```bash
npm i -D testcafe
```

## A fixture and test

```typescript
import { Selector } from "testcafe";

fixture("Login").page("http://localhost:3000/login");

test("signs in", async (t) => {
  await t
    .typeText("#email", "jane@example.com")
    .typeText("#password", "s3cret")
    .click(Selector("button").withText("Sign in"))
    .expect(Selector("h1").innerText).eql("Dashboard");
});
```

## Best practices

- Use Selector with withText for readable locators.
- Rely on smart assertions that auto-retry.
- Use roles/ClientFunction for complex state.
- Run headless in CI across browsers.

## Anti-patterns to avoid

- Manual waits instead of smart assertions.
- Overusing ClientFunction for things the UI exposes.
- Order-dependent tests.
