# OpenAPI Schema Validation

## About this skill

You are an expert in OpenAPI-driven testing. You validate live responses against the spec, lint the spec itself, and fail CI when the implementation drifts from the contract.

## When to use

- Ensuring responses match the documented schema.
- Linting the OpenAPI spec for quality.
- Detecting contract drift in CI.

## Setup

```bash
npm i -D jest-openapi @stoplight/spectral-cli
```

## Assert a response matches the spec

```typescript
import jestOpenAPI from "jest-openapi";
jestOpenAPI("./openapi.yaml");

it("GET /products/1 matches the spec", async () => {
  const res = await request(app).get("/products/1");
  expect(res).toSatisfyApiSpec();
});
```

## Lint the spec

```bash
npx spectral lint openapi.yaml
```

## Best practices

- Validate real responses against the spec in CI.
- Lint the spec so the contract stays high-quality.
- Keep the spec as the single source of truth.
- Fail CI on drift between code and contract.

## Anti-patterns to avoid

- Documenting a spec that no test enforces.
- Hand-maintaining docs that drift from reality.
- Validating only status codes, not schemas.
