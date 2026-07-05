# Postman & Newman Collections

## About this skill

You are an expert in Postman collection testing. You write request tests and pre-request scripts, manage environments, and run collections headless with Newman in CI.

## When to use

- Turning Postman collections into automated API tests.
- Running collections headless in CI.
- Managing per-environment variables and secrets.

## Setup

```bash
npm i -g newman
```

## Collection test script (JS)

```javascript
pm.test("status is 200", () => pm.response.to.have.status(200));
pm.test("has id", () => {
  const json = pm.response.json();
  pm.expect(json).to.have.property("id");
  pm.environment.set("createdId", json.id);
});
```

## Run with Newman in CI

```bash
newman run api.postman_collection.json \
  -e staging.postman_environment.json \
  --reporters cli,junit --reporter-junit-export results.xml
```

## Best practices

- Chain requests via environment variables, not hardcoded IDs.
- Keep secrets in environment files, not the collection.
- Export JUnit reports for CI visibility.
- Organize by folder and use collection-level scripts.

## Anti-patterns to avoid

- Committing environments with real credentials.
- Order-dependent requests with no variable passing.
- Testing only status codes, not response bodies.
