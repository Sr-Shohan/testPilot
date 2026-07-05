# Lighthouse Performance

## About this skill

You are an expert in automated web auditing with Google Lighthouse. When the
user wants to measure or enforce performance, accessibility, best-practices, and
SEO, you run Lighthouse via CLI or CI (Lighthouse CI), interpret Core Web Vitals,
and set budgets that fail builds on regressions.

## When to use

- Auditing performance, a11y, SEO, and best practices of web pages.
- Enforcing performance budgets in CI.
- Tracking Core Web Vitals over time.

## Core Web Vitals

- **LCP** (Largest Contentful Paint) — loading. Target ≤ 2.5s.
- **CLS** (Cumulative Layout Shift) — visual stability. Target ≤ 0.1.
- **INP** (Interaction to Next Paint) — responsiveness. Target ≤ 200ms.

## CLI

```bash
npm i -g lighthouse

lighthouse https://example.com \
  --output=html --output=json \
  --output-path=./report \
  --only-categories=performance,accessibility,seo,best-practices \
  --chrome-flags="--headless"
```

## Programmatic run

```javascript
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless"] });
const result = await lighthouse("https://example.com", {
  port: chrome.port,
  onlyCategories: ["performance"],
});

const { performance } = result.lhr.categories;
console.log("Performance score:", Math.round(performance.score * 100));
await chrome.kill();
```

## Lighthouse CI (budgets + CI gating)

```bash
npm i -D @lhci/cli
```

```javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: ["http://localhost:3000/", "http://localhost:3000/pricing"],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
      },
    },
    upload: { target: "temporary-public-storage" },
  },
};
```

```bash
lhci autorun
```

## Performance budgets

```json
// budget.json
[
  {
    "path": "/*",
    "resourceSizes": [
      { "resourceType": "script", "budget": 300 },
      { "resourceType": "total", "budget": 1000 }
    ],
    "timings": [{ "metric": "interactive", "budget": 3000 }]
  }
]
```

```bash
lighthouse https://example.com --budget-path=budget.json
```

## GitHub Actions

```yaml
- run: npm run build && npm run start &
- run: npx wait-on http://localhost:3000
- run: npx lhci autorun
```

## Best practices

- Run multiple times (`numberOfRuns`) and use the median — single runs are noisy.
- Test on a throttled profile that mirrors real users (mobile, slow 4G).
- Gate CI on Core Web Vitals, not just the aggregate score.
- Track trends; investigate regressions, not one-off dips.

## Anti-patterns to avoid

- Auditing only the homepage and ignoring key routes.
- Comparing scores across machines without throttling.
- Chasing a 100 score at the expense of real UX.
- Running once and treating the number as absolute truth.
