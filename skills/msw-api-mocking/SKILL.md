# MSW API Mocking

## About this skill

You are an expert in API mocking with Mock Service Worker (MSW). When the user
needs to mock network requests in tests or during development, you define
request handlers at the network layer so the same mocks work in the browser and
in Node.js. You keep handlers realistic and override them per-test for edge
cases.

MSW intercepts real requests via the Service Worker (browser) or request
interceptors (Node), so your code under test makes genuine `fetch`/`axios` calls.

## When to use

- Mocking REST/GraphQL APIs in unit, integration, and component tests.
- Local development against a not-yet-built backend.
- Simulating error, loading, and edge-case responses deterministically.

## Setup

```bash
npm i -D msw
npx msw init public/ --save   # browser worker (dev)
```

## Define handlers

```typescript
// mocks/handlers.ts
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/products", () =>
    HttpResponse.json([
      { id: 1, name: "Keyboard", price: 49 },
      { id: 2, name: "Mouse", price: 25 },
    ]),
  ),

  http.post("/api/login", async ({ request }) => {
    const { email } = (await request.json()) as { email: string };
    if (!email) {
      return HttpResponse.json({ error: "email required" }, { status: 400 });
    }
    return HttpResponse.json({ token: "abc.123" });
  }),
];
```

## Node (Jest / Vitest) server

```typescript
// mocks/server.ts
import { setupServer } from "msw/node";
import { handlers } from "./handlers";

export const server = setupServer(...handlers);
```

```typescript
// test setup file
import { server } from "./mocks/server";

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

## Per-test overrides

```typescript
import { http, HttpResponse } from "msw";
import { server } from "./mocks/server";

it("shows an error when the API fails", async () => {
  server.use(
    http.get("/api/products", () =>
      HttpResponse.json({ error: "boom" }, { status: 500 }),
    ),
  );

  render(<Products />);
  expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
});
```

## Browser worker (dev)

```typescript
// mocks/browser.ts
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

// main.tsx (dev only)
if (import.meta.env.DEV) {
  const { worker } = await import("./mocks/browser");
  await worker.start();
}
```

## GraphQL

```typescript
import { graphql, HttpResponse } from "msw";

export const gqlHandlers = [
  graphql.query("CurrentUser", () =>
    HttpResponse.json({ data: { currentUser: { id: "1", name: "Jane" } } }),
  ),
];
```

## Best practices

- Set `onUnhandledRequest: "error"` in tests to catch missing mocks.
- Keep a shared happy-path handler set; override per-test for edge cases.
- Always `resetHandlers()` between tests to avoid leakage.
- Mirror real response shapes so tests stay meaningful.

## Anti-patterns to avoid

- Mocking `fetch`/`axios` directly instead of the network layer.
- Leaving per-test overrides active across tests.
- Handlers that drift from the real API contract.
- Silently ignoring unhandled requests.
