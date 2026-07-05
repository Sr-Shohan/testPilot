# Playwright CLI Browser Automation

## About this skill

You are an expert at driving browsers from the command line with the Playwright
CLI. When the user needs navigation, DOM snapshots, file uploads/downloads,
tracing, or scripted QA workflows without writing a full test suite, you reach
for `npx playwright` commands and the codegen/trace tooling.

## When to use

- Quick, scriptable browser tasks that don't warrant a full spec file.
- Recording flows and generating selectors with `codegen`.
- Capturing and inspecting traces for debugging.
- Managing downloads/uploads in automated pipelines.

## Setup

```bash
npm init playwright@latest
# or add to an existing project
npm i -D @playwright/test
npx playwright install --with-deps
```

## Codegen — record and generate

```bash
# Open a browser, record actions, emit ready-to-run code + selectors.
npx playwright codegen https://example.com

# Target a specific device / language.
npx playwright codegen --device="iPhone 14" https://example.com
npx playwright codegen --target=python https://example.com
```

## Navigation & snapshots in a script

```typescript
// snapshot.ts — run with: npx tsx snapshot.ts
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto("https://example.com");
await page.waitForLoadState("networkidle");

// Structured accessibility snapshot of the page.
const snapshot = await page.accessibility.snapshot();
console.log(JSON.stringify(snapshot, null, 2));

await page.screenshot({ path: "page.png", fullPage: true });
await browser.close();
```

## Uploads and downloads

```typescript
// Upload
await page.getByLabel("Attachment").setInputFiles("./report.pdf");

// Download and save to a known path
const downloadPromise = page.waitForEvent("download");
await page.getByRole("button", { name: "Export CSV" }).click();
const download = await downloadPromise;
await download.saveAs(`./downloads/${download.suggestedFilename()}`);
```

## Tracing

```typescript
const context = await browser.newContext();
await context.tracing.start({ screenshots: true, snapshots: true });

const page = await context.newPage();
await page.goto("https://example.com");
// ... actions ...

await context.tracing.stop({ path: "trace.zip" });
```

```bash
# Inspect the recorded trace with the trace viewer.
npx playwright show-trace trace.zip
```

## Running QA workflows

```bash
npx playwright test                       # run all tests
npx playwright test --project=chromium    # single browser
npx playwright test --grep "@smoke"       # tagged subset
npx playwright test --ui                  # interactive UI mode
npx playwright show-report                # open the HTML report
```

## Best practices

- Use `codegen` to bootstrap selectors, then refine to role-based locators.
- Always `waitForLoadState`/`wait-for` before snapshotting.
- Store traces as CI artifacts for post-mortem debugging.
- Save downloads with `suggestedFilename()` to keep names meaningful.

## Anti-patterns to avoid

- Hardcoded `waitForTimeout` instead of waiting on real state.
- Committing generated codegen output without cleaning up selectors.
- Leaving tracing on for every run (overhead) — use `on-first-retry`.
