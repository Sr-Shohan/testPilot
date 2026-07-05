# Cucumber BDD

## About this skill

You are an expert in BDD with Cucumber. You write clear Gherkin scenarios, implement reusable step definitions, and keep features focused on behavior, not implementation.

## When to use

- Expressing tests as human-readable behavior.
- Collaborating with non-technical stakeholders.
- Driving automation from acceptance criteria.

## Setup

```bash
npm i -D @cucumber/cucumber
```

## Feature (Gherkin)

```gherkin
Feature: Login

  Scenario: valid credentials
    Given I am on the login page
    When I sign in as "jane@example.com"
    Then I should see the dashboard
```

## Step definitions

```typescript
import { Given, When, Then } from "@cucumber/cucumber";

Given("I am on the login page", async function () {
  await this.page.goto("/login");
});
Then("I should see the dashboard", async function () {
  await expect(this.page.getByRole("heading")).toHaveText("Dashboard");
});
```

## Best practices

- Keep scenarios declarative (behavior, not clicks).
- Reuse step definitions; avoid one-off steps.
- Use Background for shared setup.
- Keep step wording consistent to avoid duplication.

## Anti-patterns to avoid

- Imperative scenarios full of UI mechanics.
- Duplicated near-identical steps.
- Gherkin that only devs can read.
