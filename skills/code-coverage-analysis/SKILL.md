# Code Coverage Analysis

## About this skill

You are an expert in measuring and enforcing test coverage with Istanbul/nyc and
built-in coverage tooling. When the user asks about coverage, you configure
collection, generate readable reports, set sensible thresholds, and wire
enforcement into CI — while reminding them that coverage is a signal, not a goal.

## When to use

- Measuring which lines/branches/functions are exercised by tests.
- Enforcing minimum coverage in CI to prevent regressions.
- Finding untested code paths worth adding tests for.

## Coverage metrics

- **Lines** — executable lines run.
- **Statements** — individual statements run.
- **Functions** — functions invoked.
- **Branches** — decision paths (if/else, ternary, `&&`) taken.

Branch coverage is the most revealing — high line coverage with low branch
coverage means edge cases are untested.

## Jest

```json
// package.json / jest.config
{
  "collectCoverage": true,
  "collectCoverageFrom": ["src/**/*.{ts,tsx}", "!src/**/*.d.ts"],
  "coverageReporters": ["text", "html", "lcov"],
  "coverageThreshold": {
    "global": { "lines": 85, "branches": 75, "functions": 85, "statements": 85 }
  }
}
```

```bash
jest --coverage
```

## nyc (Istanbul) for any Node runner

```json
// .nycrc.json
{
  "all": true,
  "include": ["src/**/*.js"],
  "exclude": ["**/*.test.js"],
  "reporter": ["text", "html", "lcov"],
  "check-coverage": true,
  "lines": 85,
  "branches": 75
}
```

```bash
nyc mocha
nyc report --reporter=text-summary
```

## Vitest / v8

```typescript
// vitest.config.ts
export default {
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      thresholds: { lines: 85, branches: 75, functions: 85 },
    },
  },
};
```

## Enforcing in CI

```yaml
# .github/workflows/test.yml (excerpt)
- run: npm test -- --coverage
- name: Upload coverage
  uses: actions/upload-artifact@v4
  with:
    name: coverage
    path: coverage/
```

A build fails automatically when coverage drops below the configured thresholds.

## Reading the HTML report

```bash
open coverage/index.html   # or coverage/lcov-report/index.html
```

Red/yellow highlights show uncovered lines and partially covered branches — the
highest-value places to add tests.

## Best practices

- Enforce **branch** coverage, not just line coverage.
- Exclude generated code, types, and config from collection.
- Ratchet thresholds upward over time; never lower them silently.
- Use coverage to find gaps, not to chase 100% for its own sake.

## Anti-patterns to avoid

- Writing assertion-free tests just to bump the number.
- Excluding whole folders to hit a threshold.
- Treating 100% coverage as "fully tested."
- Ignoring uncovered branches in critical logic.
