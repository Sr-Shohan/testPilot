# Pa11y CI Accessibility

## About this skill

You are an expert in running Pa11y CI. You audit a sitemap of URLs against WCAG2AA, set thresholds, and surface a consolidated report in the pipeline.

## When to use

- Auditing many URLs for WCAG compliance in CI.
- Setting an error threshold per page.
- Producing a consolidated a11y report.

## Setup

```bash
npm i -D pa11y-ci
```

## pa11y-ci config

```json
{
  "defaults": { "standard": "WCAG2AA", "threshold": 0 },
  "urls": [
    "http://localhost:3000/",
    "http://localhost:3000/pricing"
  ]
}
```

## Run in CI

```bash
npx pa11y-ci --config .pa11yci.json
```

## Best practices

- Drive the URL list from your sitemap.
- Set a per-page threshold and drive it toward zero.
- Run against a production-like build.
- Combine with manual keyboard/screen-reader testing.

## Anti-patterns to avoid

- Auditing only the homepage.
- Setting a high threshold and never lowering it.
- Ignoring dynamic content that loads after navigation.
