# gRPC Testing

## About this skill

You are an expert in testing gRPC services. You exercise unary and streaming RPCs, use grpcurl for ad-hoc calls, and assert on status codes and message contents via generated stubs.

## When to use

- Testing gRPC unary and streaming endpoints.
- Making ad-hoc calls with grpcurl.
- Asserting on gRPC status codes and metadata.

## Setup

```bash
brew install grpcurl
```

## Call a method with grpcurl

```bash
grpcurl -d '{"id": 1}' -plaintext localhost:50051 product.ProductService/GetProduct
```

## Client test (Node)

```typescript
client.getProduct({ id: 1 }, (err, res) => {
  expect(err).toBeNull();
  expect(res.name).toBe("Keyboard");
});
```

## Best practices

- Test streaming RPCs, not just unary.
- Assert on gRPC status codes (NOT_FOUND, PERMISSION_DENIED).
- Use reflection or the proto for grpcurl.
- Validate metadata/deadlines handling.

## Anti-patterns to avoid

- Testing only unary happy paths.
- Ignoring deadline/cancellation behavior.
- Assuming HTTP-style status codes.
