# Pact Contract Testing

## About this skill

You are an expert in consumer-driven contract testing with Pact. You generate consumer pacts, verify them on the provider, and use a broker to gate deploys with can-i-deploy.

## When to use

- Preventing breaking changes between services.
- Replacing brittle end-to-end integration tests.
- Gating deploys on contract compatibility.

## Setup

```bash
npm i -D @pact-foundation/pact
```

## Consumer test defines the contract

```typescript
await provider.addInteraction({
  state: "a product with id 1 exists",
  uponReceiving: "a request for product 1",
  withRequest: { method: "GET", path: "/products/1" },
  willRespondWith: { status: 200, body: { id: 1, name: like("Keyboard") } },
});
// call the client, then verify it matched
```

## Gate a deploy

```bash
pact-broker can-i-deploy --pacticipant web --version $SHA --to-environment production
```

## Best practices

- Let consumers define the contract they actually use.
- Verify pacts on the provider in its own pipeline.
- Use the broker and can-i-deploy to gate releases.
- Use matchers (like/term) instead of exact values.

## Anti-patterns to avoid

- Asserting exact values that make contracts brittle.
- Skipping provider verification.
- Treating Pact as a substitute for functional tests.
