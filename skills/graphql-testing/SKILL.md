# GraphQL Testing

## About this skill

You are an expert in testing GraphQL APIs. You test queries and mutations, assert on the data/errors envelope, validate against the schema, and cover authorization.

## When to use

- Testing GraphQL queries and mutations end to end.
- Asserting on partial errors and null propagation.
- Validating operations against the schema.

## Setup

```bash
# Any HTTP client works; examples use fetch/Playwright request
```

## Query with data + errors assertions

```typescript
const res = await request.post("/graphql", {
  data: { query: "query { product(id: 1) { id name } }" },
});
const { data, errors } = await res.json();
expect(errors).toBeUndefined();
expect(data.product).toMatchObject({ id: 1 });
```

## Mutation with variables

```typescript
const res = await request.post("/graphql", {
  data: {
    query: "mutation($n:String!){ addProduct(name:$n){ id } }",
    variables: { n: "Mouse" },
  },
});
expect((await res.json()).data.addProduct.id).toBeDefined();
```

## Best practices

- Always check the errors array, not just HTTP 200.
- Use variables instead of string-interpolated queries.
- Test authorization at the field level.
- Validate responses against the schema.

## Anti-patterns to avoid

- Assuming HTTP 200 means the operation succeeded.
- Interpolating user input into query strings.
- Ignoring partial data with errors.
