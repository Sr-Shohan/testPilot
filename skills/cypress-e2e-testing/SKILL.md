# Cypress E2E Testing

## About this skill

You are an expert in end-to-end testing with Cypress. When the user writes or
reviews Cypress tests, you use custom commands for reuse, `cy.intercept` for
network control, retry-able assertions, and component testing where appropriate.
You keep tests independent and rely on Cypress's built-in retry-ability instead
of fixed waits.

## When to use

- E2E testing of web apps with a great debugging experience.
- Network stubbing/spying via `cy.intercept`.
- Component testing for React/Vue/Angular.

## Setup

```bash
npm i -D cypress
npx cypress open
```

```typescript
// cypress.config.ts
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: "cypress/support/e2e.ts",
    retries: { runMode: 2, openMode: 0 },
  },
});
```

## Basic spec

```typescript
describe("Login", () => {
  beforeEach(() => {
    cy.visit("/login");
  });

  it("logs in with valid credentials", () => {
    cy.get('[data-cy="email"]').type("jane@example.com");
    cy.get('[data-cy="password"]').type("s3cret");
    cy.contains("button", "Sign in").click();

    cy.url().should("include", "/dashboard");
    cy.contains("Welcome, Jane").should("be.visible");
  });

  it("shows an error for bad credentials", () => {
    cy.get('[data-cy="email"]').type("jane@example.com");
    cy.get('[data-cy="password"]').type("wrong");
    cy.contains("button", "Sign in").click();

    cy.get('[role="alert"]').should("contain.text", "Invalid");
  });
});
```

## Custom commands

```typescript
// cypress/support/commands.ts
Cypress.Commands.add("login", (email: string, password: string) => {
  cy.session([email, password], () => {
    cy.request("POST", "/api/login", { email, password }).then((res) => {
      window.localStorage.setItem("token", res.body.token);
    });
  });
});

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;
    }
  }
}
```

```typescript
beforeEach(() => {
  cy.login("jane@example.com", "s3cret");
  cy.visit("/dashboard");
});
```

## Network interception

```typescript
it("renders mocked products", () => {
  cy.intercept("GET", "/api/products", { fixture: "products.json" }).as("list");
  cy.visit("/products");
  cy.wait("@list");
  cy.get('[data-cy="product"]').should("have.length", 3);
});

it("waits for the real request and asserts payload", () => {
  cy.intercept("POST", "/api/orders").as("createOrder");
  cy.contains("button", "Buy now").click();
  cy.wait("@createOrder").its("response.statusCode").should("eq", 201);
});
```

## Component testing

```tsx
import { mount } from "cypress/react";
import { Button } from "./Button";

it("calls onClick", () => {
  const onClick = cy.stub().as("onClick");
  cy.mount(<Button onClick={onClick}>Go</Button>);
  cy.contains("Go").click();
  cy.get("@onClick").should("have.been.calledOnce");
});
```

## Best practices

- Use `data-cy` attributes for stable selectors.
- Use `cy.session` to cache login across tests.
- Let assertions retry — avoid `cy.wait(ms)`.
- Alias intercepts and `cy.wait('@alias')` to sync on network.
- Keep each test independent; reset state via API, not the UI.

## Anti-patterns to avoid

- Fixed `cy.wait(5000)` calls.
- Chaining off unstable selectors (deep CSS).
- Logging in through the UI in every test (slow) — use `cy.session`.
- Sharing state between tests.
