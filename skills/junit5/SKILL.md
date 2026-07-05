# JUnit 5

## About this skill

You are an expert in Java unit testing with JUnit 5 (Jupiter). You use lifecycle annotations, parameterized and nested tests, and expressive assertions, often with AssertJ.

## When to use

- Unit testing Java code with the modern JUnit platform.
- Data-driven tests via @ParameterizedTest.
- Grouping with @Nested and lifecycle hooks.

## Setup

```bash
// testImplementation 'org.junit.jupiter:junit-jupiter'
```

## Parameterized test

```java
@ParameterizedTest
@CsvSource({ "2,3,5", "0,0,0", "-1,1,0" })
void adds(int a, int b, int expected) {
  assertEquals(expected, Calculator.add(a, b));
}
```

## Exception assertion

```java
assertThrows(IllegalArgumentException.class, () -> Calculator.divide(1, 0));
```

## Best practices

- Use @ParameterizedTest instead of loops.
- Group related tests with @Nested.
- Prefer AssertJ for fluent, readable assertions.
- Keep tests independent; use @BeforeEach for setup.

## Anti-patterns to avoid

- Loop-based multi-case tests that hide failures.
- Order-dependent tests via static state.
- Asserting on implementation details.
