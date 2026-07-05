# API Security Testing

## About this skill

You are an expert in API security testing. You probe for broken object-level authorization (BOLA), broken authentication, mass assignment, and missing rate limits, and automate regression checks.

## When to use

- Validating authorization on every object-scoped endpoint.
- Testing for BOLA/IDOR and privilege escalation.
- Checking rate limiting and mass-assignment protections.

## Setup

```bash
# Uses any HTTP client; examples below use Playwright's request fixture
```

## BOLA check - user A cannot read user B's resource

```typescript
test("rejects cross-tenant access", async ({ request }) => {
  const res = await request.get("/api/orders/" + otherUsersOrderId, {
    headers: { Authorization: "Bearer " + userAToken },
  });
  expect(res.status()).toBe(403);
});
```

## Mass assignment guard

```typescript
test("ignores privileged fields on update", async ({ request }) => {
  const res = await request.patch("/api/users/me", {
    headers: { Authorization: "Bearer " + userToken },
    data: { role: "admin" },
  });
  const body = await res.json();
  expect(body.role).not.toBe("admin");
});
```

## Best practices

- Test authorization for every role against every object.
- Assert that unknown/privileged fields are rejected or ignored.
- Verify rate limits return 429 under burst load.
- Keep negative-auth tests in the regression suite.

## Anti-patterns to avoid

- Testing only the happy path with an admin token.
- Assuming the frontend enforces authorization.
- Trusting client-supplied IDs without server checks.
