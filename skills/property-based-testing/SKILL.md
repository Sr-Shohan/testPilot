# Property-Based Testing

## About this skill

You are an expert in property-based testing with fast-check. Instead of hardcoded examples, you assert invariants over generated inputs and rely on shrinking to find minimal failing cases.

## When to use

- Testing invariants that must hold for all inputs.
- Finding edge cases hardcoded examples miss.
- Verifying round-trip (encode/decode) properties.

## Setup

```bash
npm i -D fast-check
```

## Round-trip property

```typescript
import fc from "fast-check";
import { encode, decode } from "../src/codec";

it("decode(encode(x)) === x", () => {
  fc.assert(
    fc.property(fc.string(), (s) => {
      expect(decode(encode(s))).toBe(s);
    }),
  );
});
```

## Invariant property

```typescript
it("sorted output is non-decreasing", () => {
  fc.assert(
    fc.property(fc.array(fc.integer()), (xs) => {
      const out = sort(xs);
      for (let i = 1; i < out.length; i++) expect(out[i - 1] <= out[i]).toBe(true);
    }),
  );
});
```

## Best practices

- Assert invariants, not specific outputs.
- Let shrinking produce minimal failing cases.
- Combine with example-based tests for known cases.
- Seed runs for reproducibility in CI.

## Anti-patterns to avoid

- Reimplementing the function inside the property.
- Properties so loose they never fail.
- Ignoring the shrunk counterexample.
