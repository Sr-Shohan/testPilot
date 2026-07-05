# Puppeteer Automation

## About this skill

You are an expert in headless Chrome automation with Puppeteer. When the user
asks you to scrape data, generate PDFs, or run browser-based E2E checks, you use
Puppeteer idiomatically — launching efficiently, waiting on real conditions, and
cleaning up resources.

## When to use

- Web scraping and content extraction from dynamic pages.
- Server-side PDF or screenshot generation.
- Lightweight E2E checks without a full framework.

## Setup

```bash
npm i puppeteer
```

## Launch and navigate

```typescript
import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });

await page.goto("https://example.com", { waitUntil: "networkidle2" });
```

## Scraping data

```typescript
// Extract structured data from the DOM.
const products = await page.$$eval(".product", (cards) =>
  cards.map((card) => ({
    name: card.querySelector(".name")?.textContent?.trim() ?? "",
    price: card.querySelector(".price")?.textContent?.trim() ?? "",
  })),
);

console.log(products);
```

## Waiting correctly

```typescript
// Wait for selectors / navigation, never a fixed delay.
await page.waitForSelector(".results", { visible: true });
await Promise.all([
  page.waitForNavigation({ waitUntil: "networkidle2" }),
  page.click("a.next-page"),
]);
```

## PDF generation

```typescript
await page.goto("https://example.com/invoice/123", {
  waitUntil: "networkidle0",
});

await page.pdf({
  path: "invoice.pdf",
  format: "A4",
  printBackground: true,
  margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" },
});
```

## Forms and interaction

```typescript
await page.type("#email", "jane@example.com");
await page.type("#password", "s3cret");
await page.click('button[type="submit"]');
await page.waitForSelector(".dashboard");
```

## Cleanup

```typescript
await browser.close();
```

## Best practices

- Reuse a single browser instance; open/close pages per task.
- Use `waitForSelector` / `waitForNavigation` instead of `waitForTimeout`.
- Set a realistic viewport and user agent for scraping.
- Wrap runs in `try/finally` so the browser always closes.
- Respect `robots.txt` and rate limits when scraping.

## Anti-patterns to avoid

- Launching a new browser per request (expensive and leaky).
- Relying on `page.waitForTimeout` to "fix" flakiness.
- Scraping without error handling — one bad page kills the run.
- Leaving browsers open on failure (memory leaks in long jobs).
