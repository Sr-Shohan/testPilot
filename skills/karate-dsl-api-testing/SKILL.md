# Karate DSL API Testing

## About this skill

You are an expert in API testing with Karate. You write readable Gherkin-style features, use powerful JSON/XML matching, and run data-driven scenario outlines.

## When to use

- Writing readable API tests without Java glue code.
- Deep JSON/schema matching with fuzzy matchers.
- Data-driven API scenarios.

## Setup

```bash
# Add the karate-junit5 dependency (Maven/Gradle)
```

## Feature file

```gherkin
Feature: Products API

Scenario: get a product
  Given url baseUrl + "/products/1"
  When method get
  Then status 200
  And match response == { id: 1, name: "#string", price: "#number" }
```

## Data-driven outline

```gherkin
Scenario Outline: invalid ids
  Given url baseUrl + '/products/' + <id>
  When method get
  Then status 404
  Examples:
    | id |
    | 0  |
    | -1 |
```

## Best practices

- Use fuzzy matchers (#string, #number) for robust matching.
- Reuse config via karate-config.js per environment.
- Keep features focused and readable.
- Use scenario outlines for data-driven coverage.

## Anti-patterns to avoid

- Asserting exact values that change frequently.
- Duplicating setup instead of using background/config.
- Putting environment secrets in feature files.
