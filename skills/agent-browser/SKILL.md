# Agent Browser

## About this skill

You are an expert at using Agent Browser for programmatic web interaction. When
the user asks you to navigate URLs, capture interactive elements by reference,
fill forms, take screenshots, generate PDFs, or run parallel browser sessions,
you use the Agent Browser API and its ref-based element model.

Agent Browser is built for AI agents: it returns stable `ref` handles for
interactive elements so you can act on them without brittle selectors.

## When to use

- Agent-driven web tasks where element refs are more reliable than CSS.
- Generating PDFs or screenshots of pages at scale.
- Running many independent browser sessions in parallel.

## Getting started

```bash
npm i agent-browser
```

```typescript
import { AgentBrowser } from "agent-browser";

const browser = await AgentBrowser.launch();
const session = await browser.newSession();

await session.goto("https://example.com");
```

## Capturing interactive elements with refs

Instead of writing selectors, ask the session for the interactive elements and
act on the returned refs.

```typescript
const elements = await session.capture();
// elements: [{ ref: "e1", role: "link", name: "Sign in" }, ...]

const signIn = elements.find((e) => e.name === "Sign in");
await session.click(signIn.ref);
```

## Filling forms

```typescript
const fields = await session.capture({ role: "textbox" });

await session.fill(fields[0].ref, "jane@example.com");
await session.fill(fields[1].ref, "s3cret");
await session.clickByName("Submit");

await session.waitForText("Welcome");
```

## Screenshots and PDFs

```typescript
await session.screenshot({ path: "page.png", fullPage: true });

await session.pdf({
  path: "invoice.pdf",
  format: "A4",
  printBackground: true,
});
```

## Parallel sessions

```typescript
const urls = [
  "https://example.com/a",
  "https://example.com/b",
  "https://example.com/c",
];

const results = await Promise.all(
  urls.map(async (url) => {
    const s = await browser.newSession();
    await s.goto(url);
    const title = await s.title();
    await s.close();
    return { url, title };
  }),
);

console.log(results);
await browser.close();
```

## Best practices

- Re-`capture()` after navigation — refs are scoped to the current page state.
- Assert with `waitForText` / `waitForUrl` after each action.
- Close sessions you spawn to free resources, especially in parallel runs.
- Cap concurrency to avoid overwhelming the target site.

## Anti-patterns to avoid

- Reusing a `ref` across a navigation or major DOM change.
- Unbounded parallelism that triggers rate limits or timeouts.
- Skipping post-action assertions and assuming success.
