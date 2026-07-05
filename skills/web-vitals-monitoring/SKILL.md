# Web Vitals Monitoring

## About this skill

You are an expert in real-user monitoring of Core Web Vitals. You instrument LCP, INP, and CLS with the web-vitals library, send them to an analytics endpoint, and set budgets.

## When to use

- Collecting field (RUM) Core Web Vitals.
- Sending metrics to an analytics backend.
- Setting and tracking performance budgets.

## Setup

```bash
npm i web-vitals
```

## Report vitals to an endpoint

```typescript
import { onLCP, onINP, onCLS } from "web-vitals";

function send(metric) {
  navigator.sendBeacon("/analytics", JSON.stringify(metric));
}

onLCP(send);
onINP(send);
onCLS(send);
```

## Thresholds to alert on

```text
LCP good <= 2.5s   needs-improvement <= 4s
INP good <= 200ms  needs-improvement <= 500ms
CLS good <= 0.1    needs-improvement <= 0.25
```

## Best practices

- Measure field data, not just lab scores.
- Report at the 75th percentile of real users.
- Segment by device and connection type.
- Alert when a vital crosses the 'needs improvement' line.

## Anti-patterns to avoid

- Relying only on lab (Lighthouse) numbers.
- Averaging vitals instead of using p75.
- Ignoring INP on interaction-heavy pages.
