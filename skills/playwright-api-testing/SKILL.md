# Playwright API Testing

## About this skill

You are an expert in API testing with Playwright's `APIRequestContext`. When the
user tests REST or GraphQL endpoints, you use Playwright's request fixture for
fast, browser-free HTTP tests, share auth via context, validate status/body/
headers, and combine API setup with UI tests when useful.

## When to use

- Testing REST/GraphQL endpoints without a browser.
- Seeding state via API before UI tests (fast setup).
- Contract-style checks on responses in CI.

## Setup

```bash
npm i -D @playwright/test
```

```typescript
// playwright.config.ts (excerpt)
export default defineConfig({
  use: {
    baseURL: process.env.API_URL ?? "https://api.example.com",
    extraHTTPHeaders: { Accept: "application/json" },
  },
});
```

## REST tests with the `request` fixture

```typescript
import { test, expect } from "@playwright/test";

test.describe("Products API", () => {
  test("GET /products returns a list", async ({ request }) => {
    const res = await request.get("/products");
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body[0]).toHaveProperty("id");
  });

  test("POST /products creates a product", async ({ request }) => {
    const res = await request.post("/products", {
      data: { name: "Keyboard", price: 49 },
    });
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject({ name: "Keyboard" });
  });
});
```

## Authenticated context

```typescript
import { test as base, request } from "@playwright/test";

const test = base.extend<{ apiToken: string }>({
  apiToken: async ({}, use) => {
    const ctx = await request.newContext();
    const res = await ctx.post("/login", {
      data: { email: process.env.API_USER, password: process.env.API_PASS },
    });
    const { token } = await res.json();
    await use(token);
    await ctx.dispose();
  },
});

test("reads the current user", async ({ request, apiToken }) => {
  const res = await request.get("/me", {
    headers: { Authorization: `Bearer ${apiToken}` },
  });
  expect(res.ok()).toBeTruthy();
});
```

## GraphQL

```typescript
test("query currentUser", async ({ request }) => {
  const res = await request.post("/graphql", {
    data: { query: `query { currentUser { id email } }` },
  });
  expect(res.status()).toBe(200);
  const { data, errors } = await res.json();
  expect(errors).toBeUndefined();
  expect(data.currentUser).toHaveProperty("email");
});
```

## Response assertions

```typescript
const res = await request.get("/products/1");
expect(res.status()).toBe(200);
expect(res.headers()["content-type"]).toContain("application/json");
expect(await res.json()).toMatchObject({ id: 1 });
```

## API setup for UI tests

```typescript
test("dashboard shows the seeded order", async ({ request, page }) => {
  // Seed via API (fast), then verify in the UI.
  await request.post("/orders", { data: { item: "Keyboard" } });

  await page.goto("/dashboard");
  await expect(page.getByText("Keyboard")).toBeVisible();
});
```

## Best practices

- Use the `request` fixture, not raw `fetch`, to inherit config/auth.
- Dispose custom contexts you create.
- Assert status, headers, and body shape — not just 200.
- Seed test data via API to keep UI tests fast and isolated.

## Anti-patterns to avoid

- Asserting only the status code and ignoring the payload.
- Hardcoding tokens/URLs instead of using env + config.
- Re-authenticating on every request instead of reusing context.
