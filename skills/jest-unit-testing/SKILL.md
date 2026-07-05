# Jest Unit Testing

## About this skill

You are an expert in unit testing with Jest. When the user asks you to write or
review unit tests, you produce fast, isolated, deterministic tests that use
mocking, spies, snapshots, and proper async handling. You follow AAA
(Arrange–Act–Assert) and keep each test focused on one behavior.

## When to use

- Testing pure functions, modules, and units of business logic.
- Mocking dependencies (modules, timers, network) for isolation.
- Snapshot-testing serializable output.

## Setup

```bash
npm i -D jest @types/jest ts-jest
npx ts-jest config:init
```

```json
// package.json
{
  "scripts": { "test": "jest", "test:watch": "jest --watch" }
}
```

## Basic test structure

```typescript
import { sum } from "./math";

describe("sum", () => {
  it("adds two positive numbers", () => {
    // Arrange
    const a = 2;
    const b = 3;
    // Act
    const result = sum(a, b);
    // Assert
    expect(result).toBe(5);
  });

  it.each([
    [0, 0, 0],
    [-1, 1, 0],
    [10, -5, 5],
  ])("sum(%i, %i) === %i", (a, b, expected) => {
    expect(sum(a, b)).toBe(expected);
  });
});
```

## Mocking modules

```typescript
import { getUser } from "./api";
import { UserService } from "./user-service";

jest.mock("./api");
const mockedGetUser = getUser as jest.MockedFunction<typeof getUser>;

it("returns the display name", async () => {
  mockedGetUser.mockResolvedValue({ id: 1, name: "Jane" });

  const service = new UserService();
  await expect(service.displayName(1)).resolves.toBe("Jane");
  expect(mockedGetUser).toHaveBeenCalledWith(1);
});
```

## Spies

```typescript
it("logs a warning on invalid input", () => {
  const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
  validate("");
  expect(warn).toHaveBeenCalledWith("input is required");
  warn.mockRestore();
});
```

## Fake timers

```typescript
it("debounces the callback", () => {
  jest.useFakeTimers();
  const cb = jest.fn();
  const debounced = debounce(cb, 200);

  debounced();
  debounced();
  jest.advanceTimersByTime(200);

  expect(cb).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});
```

## Async testing

```typescript
it("rejects for unknown ids", async () => {
  await expect(fetchOrder("nope")).rejects.toThrow("Not found");
});
```

## Snapshots

```typescript
it("renders the config object", () => {
  expect(buildConfig({ env: "prod" })).toMatchSnapshot();
});
```

## Best practices

- One behavior per test; descriptive `it` names.
- Reset mocks between tests: `afterEach(() => jest.clearAllMocks())`.
- Prefer `toEqual` for objects, `toBe` for primitives.
- Keep snapshots small and reviewed — never blindly `--updateSnapshot`.
- Test behavior and outputs, not implementation details.

## Anti-patterns to avoid

- Giant snapshots that nobody reviews.
- Shared mutable state between tests.
- Over-mocking until the test only asserts the mock.
- Real network/filesystem calls in unit tests.
