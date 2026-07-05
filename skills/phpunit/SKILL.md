# PHPUnit

## About this skill

You are an expert in PHP unit testing with PHPUnit. You write test cases with data providers, create test doubles with the mock builder, and enforce coverage.

## When to use

- Unit testing PHP classes and services.
- Data-driven tests with @dataProvider.
- Mocking collaborators for isolation.

## Setup

```bash
composer require --dev phpunit/phpunit
```

## Test with a data provider

```php
public static function sums(): array {
  return [[2, 3, 5], [0, 0, 0]];
}

#[DataProvider("sums")]
public function testAdds(int $a, int $b, int $expected): void {
  $this->assertSame($expected, Calculator::add($a, $b));
}
```

## Mock a collaborator

```php
$repo = $this->createMock(UserRepository::class);
$repo->method("find")->willReturn(new User("Jane"));
$this->assertSame("Jane", (new UserService($repo))->name(1));
```

## Best practices

- Use assertSame over assertEquals for strict checks.
- Isolate units with mocks at boundaries.
- Use data providers for combinatorial cases.
- Enforce coverage thresholds in CI.

## Anti-patterns to avoid

- Testing against a real database in unit tests.
- Loose assertEquals hiding type bugs.
- Giant test methods covering many behaviors.
