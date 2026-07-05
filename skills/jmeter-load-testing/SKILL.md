# JMeter Load Testing

## About this skill

You are an expert in load testing with Apache JMeter. You build thread groups, parameterize with CSV data, add assertions, and run headless in CI with HTML dashboards.

## When to use

- Load and stress testing HTTP APIs and web apps.
- Running JMeter headless in CI with reports.
- Parameterizing tests with data files.

## Setup

```bash
brew install jmeter   # or download Apache JMeter
```

## Run a plan headless with a dashboard

```bash
jmeter -n -t plan.jmx -l results.jtl -e -o ./report \
  -Jthreads=100 -Jrampup=30 -Jduration=300
```

## Response assertion (in the .jmx via GUI)

```text
Response Assertion:
  Field to test: Response Code
  Pattern matching rule: Equals
  Patterns to test: 200
```

## Best practices

- Parameterize load via -J properties for reuse.
- Use CSV Data Set Config for realistic inputs.
- Run distributed for high load; one machine is a bottleneck.
- Generate the HTML dashboard for shareable results.

## Anti-patterns to avoid

- Running the GUI for actual load tests.
- Ignoring ramp-up and hammering from zero.
- No assertions - a fast error is still an error.
