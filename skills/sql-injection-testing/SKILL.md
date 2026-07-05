# SQL Injection Testing

## About this skill

You are an expert in SQL injection testing. You probe inputs with sqlmap, confirm parameterized queries, and add regression tests that prove injection payloads are neutralized.

## When to use

- Probing endpoints and forms for SQL injection.
- Verifying a reported SQLi is actually fixed.
- Adding regression coverage for injection payloads.

## Setup

```bash
pip install sqlmap   # or use the sqlmap.py distribution
```

## Probe an endpoint with sqlmap

```bash
sqlmap -u "https://example.com/items?id=1" --batch --level=2 --risk=1
```

## Regression: payloads are treated as data

```typescript
test("injection payload returns no rows, not an error", async ({ request }) => {
  const res = await request.get("/api/items", {
    params: { q: "1 OR 1=1; --" },
  });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual([]);
});
```

## Best practices

- Use parameterized queries / prepared statements everywhere.
- Test every user-controlled input, including headers and JSON.
- Only run sqlmap against systems you are authorized to test.
- Add a regression test for each confirmed vulnerability.

## Anti-patterns to avoid

- Building SQL by string concatenation.
- Relying on input escaping instead of parameterization.
- Running sqlmap against production or third-party sites.
