# Sinon Mocking

## About this skill

You are an expert in test doubles with Sinon. You create spies, stubs, and mocks, control time with fake timers, and always restore the environment after each test.

## When to use

- Spying on and stubbing functions/methods.
- Controlling time with fake timers.
- Isolating units from side effects.

## Setup

```bash
npm i -D sinon
```

## Stub and assert calls

```javascript
import sinon from "sinon";

it("retries once on failure", async () => {
  const api = { get: sinon.stub() };
  api.get.onFirstCall().rejects(new Error("boom"));
  api.get.onSecondCall().resolves({ ok: true });
  await withRetry(api);
  sinon.assert.calledTwice(api.get);
});
```

## Fake timers

```javascript
const clock = sinon.useFakeTimers();
debounced();
clock.tick(200);
sinon.assert.calledOnce(cb);
clock.restore();
```

## Best practices

- Use a sandbox and restore it in afterEach.
- Stub at boundaries (network, time), not everything.
- Assert behavior via calledWith, not internals.
- Restore fake timers to avoid cross-test leakage.

## Anti-patterns to avoid

- Forgetting to restore stubs/timers.
- Over-mocking until the test asserts only mocks.
- Stubbing the very function under test.
