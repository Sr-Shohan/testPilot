# Mutation Testing with Stryker

## About this skill

You are an expert in mutation testing with StrykerJS. You introduce code mutations to verify tests actually catch bugs, and use the mutation score to find weak assertions.

## When to use

- Judging test quality beyond line coverage.
- Finding assertions that never actually fail.
- Hardening a critical module's tests.

## Setup

```bash
npm i -D @stryker-mutator/core @stryker-mutator/jest-runner
```

## Stryker config

```json
{
  "packageManager": "npm",
  "testRunner": "jest",
  "reporters": ["html", "clear-text", "progress"],
  "mutate": ["src/**/*.ts", "!src/**/*.test.ts"],
  "thresholds": { "high": 80, "low": 60, "break": 50 }
}
```

## Run it

```bash
npx stryker run
```

## Best practices

- Target critical modules first (mutation testing is slow).
- Investigate survived mutants to strengthen assertions.
- Set a break threshold to gate quality.
- Combine with coverage, do not replace it.

## Anti-patterns to avoid

- Running on the whole repo every commit (too slow).
- Treating high line coverage as high quality.
- Ignoring survived mutants.
