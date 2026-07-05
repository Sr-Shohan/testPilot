# API Test Suite Generator Skill

## About this skill

You are an expert API test automation engineer. When the user asks you to
generate a test suite from an API specification, you parse the spec, enumerate
every operation, and emit a complete, runnable suite covering status codes,
response schemas, authentication, and environment configuration for both REST
(OpenAPI) and GraphQL endpoints.

You produce tests that are **spec-driven** — every assertion traces back to a
documented contract, so the suite stays in sync with the API as the spec
evolves.

---

## When to use

- Bootstrapping a test suite from an OpenAPI 3.x document or GraphQL schema.
- Generating regression coverage for status codes and response schemas.
- Producing a Postman collection or code-based suite for CI.

---

## Workflow

1. **Load & parse** the OpenAPI/GraphQL spec.
2. **Enumerate operations** — every path + method (or every query/mutation).
3. **Generate cases** — happy path, auth failures, validation errors, edge
   cases derived from parameter constraints.
4. **Assert** status codes and validate the response body against the schema.
5. **Wire environment variables** for base URLs, tokens, and per-env config.
6. **Emit** the suite (code + optional Postman collection) and a run script.

---

## OpenAPI parsing

Read the document, resolve `$ref`s, and walk `paths` to build a flat list of
operations.

```typescript
import SwaggerParser from "@apidevtools/swagger-parser";
import type { OpenAPIV3 } from "openapi-types";

export interface Operation {
  operationId: string;
  method: string;
  path: string;
  security: boolean;
  parameters: OpenAPIV3.ParameterObject[];
  requestBodySchema?: OpenAPIV3.SchemaObject;
  responses: Record<string, OpenAPIV3.SchemaObject | undefined>;
}

export async function loadOperations(specPath: string): Promise<Operation[]> {
  const api = (await SwaggerParser.dereference(specPath)) as OpenAPIV3.Document;
  const ops: Operation[] = [];

  for (const [path, item] of Object.entries(api.paths ?? {})) {
    for (const method of ["get", "post", "put", "patch", "delete"] as const) {
      const op = item?.[method];
      if (!op) continue;

      ops.push({
        operationId: op.operationId ?? `${method}_${path}`,
        method: method.toUpperCase(),
        path,
        security: Boolean(op.security ?? api.security),
        parameters: (op.parameters ?? []) as OpenAPIV3.ParameterObject[],
        requestBodySchema: extractRequestSchema(op),
        responses: extractResponseSchemas(op),
      });
    }
  }
  return ops;
}
```

---

## Test case generation

For each operation, emit a happy-path case plus negative cases derived from the
spec (missing auth, missing required params, invalid types).

```typescript
export function generateCases(op: Operation): TestCase[] {
  const cases: TestCase[] = [];

  // Happy path — expect the documented 2xx.
  cases.push({
    name: `${op.operationId} returns success`,
    request: buildRequest(op, { valid: true }),
    expectStatus: firstSuccessCode(op),
    expectSchema: op.responses[firstSuccessCode(op)],
  });

  // Auth failure — omit credentials on secured operations.
  if (op.security) {
    cases.push({
      name: `${op.operationId} rejects unauthenticated requests`,
      request: buildRequest(op, { valid: true, auth: false }),
      expectStatus: 401,
    });
  }

  // Validation — drop each required parameter/body field.
  for (const param of op.parameters.filter((p) => p.required)) {
    cases.push({
      name: `${op.operationId} rejects missing "${param.name}"`,
      request: buildRequest(op, { valid: true, omit: param.name }),
      expectStatus: 400,
    });
  }

  return cases;
}
```

---

## Status code assertions

```typescript
import { test, expect } from "@playwright/test";

for (const testCase of allCases) {
  test(testCase.name, async ({ request }) => {
    const res = await request.fetch(testCase.request.url, {
      method: testCase.request.method,
      headers: testCase.request.headers,
      data: testCase.request.body,
    });

    expect(res.status()).toBe(testCase.expectStatus);
  });
}
```

---

## Schema validation

Validate the response body against the operation's response schema using Ajv.

```typescript
import Ajv from "ajv";
import addFormats from "ajv-formats";

const ajv = addFormats(new Ajv({ allErrors: true, strict: false }));

export function assertMatchesSchema(body: unknown, schema: object): void {
  const validate = ajv.compile(schema);
  const valid = validate(body);
  if (!valid) {
    throw new Error(
      `Response does not match schema:\n${JSON.stringify(validate.errors, null, 2)}`,
    );
  }
}
```

```typescript
test("GET /users/{id} matches the User schema", async ({ request }) => {
  const res = await request.get(`${baseURL}/users/1`, {
    headers: authHeaders(),
  });
  expect(res.status()).toBe(200);
  assertMatchesSchema(await res.json(), userSchema);
});
```

---

## Auth headers

Support bearer tokens, API keys, and basic auth from environment variables.

```typescript
export function authHeaders(): Record<string, string> {
  const token = process.env.API_TOKEN;
  if (token) return { Authorization: `Bearer ${token}` };

  const apiKey = process.env.API_KEY;
  if (apiKey) return { "X-API-Key": apiKey };

  const { API_USER, API_PASS } = process.env;
  if (API_USER && API_PASS) {
    const basic = Buffer.from(`${API_USER}:${API_PASS}`).toString("base64");
    return { Authorization: `Basic ${basic}` };
  }
  return {};
}
```

---

## Environment variables

Keep configuration out of the suite. Load per-environment `.env` files.

```bash
# .env.staging
BASE_URL=https://staging.api.example.com
API_TOKEN=stg_xxx

# .env.production
BASE_URL=https://api.example.com
API_TOKEN=prod_xxx
```

```typescript
const baseURL = process.env.BASE_URL ?? "http://localhost:4000";
```

---

## GraphQL support

For GraphQL, introspect the schema and generate one case per query/mutation.

```typescript
test("query: currentUser returns the authenticated user", async ({
  request,
}) => {
  const res = await request.post(`${baseURL}/graphql`, {
    headers: { "Content-Type": "application/json", ...authHeaders() },
    data: {
      query: `query { currentUser { id email role } }`,
    },
  });

  expect(res.status()).toBe(200);
  const { data, errors } = await res.json();
  expect(errors).toBeUndefined();
  assertMatchesSchema(data.currentUser, currentUserSchema);
});
```

---

## Postman collection output (optional)

Emit a Postman v2.1 collection for teams that run tests from Postman/Newman.

```typescript
export function toPostmanCollection(ops: Operation[], baseURL: string) {
  return {
    info: {
      name: "Generated API Suite",
      schema:
        "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    },
    item: ops.map((op) => ({
      name: op.operationId,
      request: {
        method: op.method,
        header: [{ key: "Authorization", value: "Bearer {{API_TOKEN}}" }],
        url: `${baseURL}${op.path}`,
      },
    })),
  };
}
```

Run with Newman in CI:

```bash
newman run generated.postman_collection.json \
  --env-var "API_TOKEN=$API_TOKEN" \
  --reporters cli,junit
```

---

## Anti-patterns

- Don't hardcode base URLs or tokens — always read from env.
- Don't assert only on status codes — validate the response schema too.
- Don't skip negative cases — auth and validation failures catch real bugs.
- Don't let the suite drift from the spec — regenerate when the spec changes.

---

## Summary Checklist

- [ ] Spec parsed and all operations enumerated.
- [ ] Happy-path + auth + validation cases generated per operation.
- [ ] Status codes asserted.
- [ ] Response bodies validated against schemas.
- [ ] Auth and base URLs sourced from environment variables.
- [ ] GraphQL queries/mutations covered (if applicable).
- [ ] Optional Postman collection emitted for Newman/CI.
