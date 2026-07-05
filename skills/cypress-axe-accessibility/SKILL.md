# Cypress Axe Accessibility

## About this skill

You are an expert at accessibility testing in Cypress using cypress-axe. You inject axe, check pages and specific regions, and log violations to the Cypress runner.

## When to use

- Adding a11y assertions to existing Cypress specs.
- Checking specific components or regions.
- Logging violations to the Cypress command log.

## Setup

```bash
npm i -D cypress-axe axe-core
```

## Check a page

```javascript
import "cypress-axe";

it("dashboard has no violations", () => {
  cy.visit("/dashboard");
  cy.injectAxe();
  cy.checkA11y();
});
```

## Scope to a region and log violations

```javascript
cy.checkA11y("[data-cy=nav]", null, (violations) => {
  violations.forEach((v) => cy.log(v.id + ": " + v.nodes.length));
});
```

## Best practices

- Call injectAxe after each navigation.
- Scope checks to regions when triaging noisy pages.
- Log violations for quick debugging in the runner.
- Combine with keyboard and screen-reader testing.

## Anti-patterns to avoid

- Forgetting to re-inject axe after navigation.
- Disabling rules rather than fixing issues.
- Testing only static initial content.
