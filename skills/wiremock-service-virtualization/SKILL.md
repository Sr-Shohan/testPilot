# WireMock Service Virtualization

## About this skill

You are an expert in service virtualization with WireMock. You stub third-party APIs, simulate faults and delays, and verify outgoing requests for deterministic integration tests.

## When to use

- Isolating tests from flaky third-party APIs.
- Simulating error responses, timeouts, and latency.
- Verifying the requests your code sends.

## Setup

```bash
# Run the standalone JAR or the Docker image wiremock/wiremock
```

## Stub mapping (JSON)

```json
{
  "request": { "method": "GET", "url": "/rates/USD" },
  "response": {
    "status": 200,
    "jsonBody": { "rate": 1.1 },
    "fixedDelayMilliseconds": 200
  }
}
```

## Simulate a fault

```json
{
  "request": { "method": "GET", "url": "/flaky" },
  "response": { "fault": "CONNECTION_RESET_BY_PEER" }
}
```

## Best practices

- Simulate latency and faults, not just happy paths.
- Verify outgoing requests match expectations.
- Reset stubs between tests for isolation.
- Keep mappings version-controlled with the tests.

## Anti-patterns to avoid

- Only stubbing success responses.
- Leaving stubs registered across tests.
- Mocking so much that tests prove nothing.
