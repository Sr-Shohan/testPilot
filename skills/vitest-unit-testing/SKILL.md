# Vitest Unit Testing

## About this skill

You are an expert in unit testing with Vitest — the Vite-native test runner with
a Jest-compatible API, first-class ESM/TypeScript support, and instant HMR-style
watch mode. When the user tests a Vite/ESM project, prefer Vitest over Jest for
speed and zero-config TS.

## When to use

- Vite, SvelteKit, Nuxt, or ESM-first TypeScript projects.
- Migrating from Jest and wanting faster feedback.
- In-source testing or coverage via `v8`/`istanbul`.

## Setup

```bash
npm i -D vitest @vitest/coverage-v8
```

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node", // or "jsdom" for DOM tests
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      thresholds: { lines: 80, functions: 80, branches: 75 },
    },
  },
});
```

```json
{ "scripts": { "test": "vitest", "test:run": "vitest run", "coverage": "vitest run --coverage" } }
```

## Basic tests

```typescript
import { describe, it, expect, vi } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it.each([
    ["A B C", "a-b-c"],
    ["  trim  ", "trim"],
  ])("slugify(%s) === %s", (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});
```

## Mocking with `vi`

```typescript
import { vi, it, expect } from "vitest";
import * as api from "./api";

it("caches the second call", async () => {
  const spy = vi.spyOn(api, "fetchRate").mockResolvedValue(1.1);

  await getRate("USD");
  await getRate("USD");

  expect(spy).toHaveBeenCalledTimes(1); // cached
});

// Module mock
vi.mock("./logger", () => ({ log: vi.fn() }));
```

## Fake timers

```typescript
import { vi, it, expect } from "vitest";

it("throttles", () => {
  vi.useFakeTimers();
  const fn = vi.fn();
  const throttled = throttle(fn, 100);
  throttled();
  throttled();
  vi.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledTimes(1);
  vi.useRealTimers();
});
```

## In-source testing

```typescript
export function add(a: number, b: number) {
  return a + b;
}

// Stripped from production builds via define.
if (import.meta.vitest) {
  const { it, expect } = import.meta.vitest;
  it("adds", () => expect(add(1, 2)).toBe(3));
}
```

## Best practices

- Use `vitest run` in CI; watch mode locally.
- Reset mocks with `vi.restoreAllMocks()` in `afterEach`.
- Enable `globals: true` to avoid importing `describe`/`it` everywhere.
- Set coverage thresholds and enforce them in CI.

## Anti-patterns to avoid

- Mixing Jest and Vitest globals in the same project.
- Forgetting `--coverage` produces stale reports.
- Real I/O in unit tests — mock it.
