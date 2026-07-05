# Supertest API Testing

## About this skill

You are an expert in Node API integration testing with Supertest. You mount the app in-process, exercise routes without a live port, and assert on status, headers, and body.

## When to use

- Integration-testing Express/Fastify/Koa routes.
- Testing middleware, auth, and error handling.
- Fast in-process API tests without a running server.

## Setup

```bash
npm i -D supertest jest @types/supertest
```

## Test a route

```typescript
import request from "supertest";
import { app } from "../src/app";

it("creates a user", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Jane" })
    .expect(201);
  expect(res.body).toMatchObject({ name: "Jane" });
});
```

## Auth-protected route

```typescript
it("rejects without a token", async () => {
  await request(app).get("/me").expect(401);
});
```

## Best practices

- Import the app, not a running server, for speed.
- Reset DB/state between tests.
- Assert on body and headers, not just status.
- Cover error and auth paths, not only happy paths.

## Anti-patterns to avoid

- Starting a real server and hitting a port unnecessarily.
- Sharing mutable state across tests.
- Only asserting the status code.
