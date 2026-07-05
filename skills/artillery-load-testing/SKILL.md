# Artillery Load Testing

## About this skill

You are an expert in load testing with Artillery. You define phases and scenarios in YAML, set SLO checks, and run tests locally or distributed in CI.

## When to use

- Quick YAML-defined load tests for HTTP/WebSocket.
- Enforcing latency SLOs in CI.
- Smoke-testing endpoints under light load.

## Setup

```bash
npm i -D artillery
```

## Load test config

```yaml
config:
  target: "https://api.example.com"
  phases:
    - duration: 60
      arrivalRate: 5
      rampTo: 50
  ensure:
    p95: 500
    maxErrorRate: 1
scenarios:
  - flow:
      - get:
          url: "/products"
```

## Run it

```bash
npx artillery run load.yml --output report.json
npx artillery report report.json
```

## Best practices

- Use ensure/SLO checks so tests fail on regressions.
- Ramp arrival rate to model growing traffic.
- Add think time between steps for realism.
- Export JSON and generate an HTML report.

## Anti-patterns to avoid

- Load testing without SLO thresholds.
- Constant arrival rate with no ramp.
- Running only from one region and ignoring latency.
