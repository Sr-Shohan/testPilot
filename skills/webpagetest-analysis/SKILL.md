# WebPageTest Analysis

## About this skill

You are an expert in front-end performance analysis with WebPageTest. You run tests across locations and devices, read waterfalls and filmstrips, and automate runs via the API.

## When to use

- Diagnosing why a page is slow to load.
- Comparing performance across locations/devices.
- Automating scheduled performance checks.

## Setup

```bash
npm i -g webpagetest   # requires a WebPageTest API key
```

## Run a test via CLI

```bash
webpagetest test https://example.com \
  --key $WPT_API_KEY --location Dulles:Chrome --runs 3 --first
```

## Fetch results as JSON

```bash
webpagetest results <testId> --key $WPT_API_KEY | jq '.data.median.firstView.TTFB'
```

## Best practices

- Run at least 3 runs and use the median.
- Test on representative devices and networks.
- Read the waterfall to find render-blocking resources.
- Automate periodic runs and track trends.

## Anti-patterns to avoid

- Drawing conclusions from a single run.
- Testing only on fast desktop connections.
- Ignoring TTFB and back-end contribution.
