# Go Testing

## About this skill

You are an expert in Go testing. You write table-driven tests, use subtests with t.Run, add testify assertions when helpful, and measure coverage with the toolchain.

## When to use

- Unit testing Go packages idiomatically.
- Covering many cases with table-driven tests.
- Measuring and enforcing coverage.

## Setup

```bash
go get github.com/stretchr/testify
```

## Table-driven test

```go
func TestSlugify(t *testing.T) {
  cases := []struct{ in, want string }{
    {"Hello World", "hello-world"},
    {"  trim  ", "trim"},
  }
  for _, c := range cases {
    t.Run(c.in, func(t *testing.T) {
      if got := Slugify(c.in); got != c.want {
        t.Fatalf("got %q want %q", got, c.want)
      }
    })
  }
}
```

## Run with coverage

```bash
go test ./... -race -cover
```

## Best practices

- Use table-driven tests with t.Run subtests.
- Run with -race to catch data races.
- Prefer stdlib; add testify only where it clarifies.
- Keep tests in the same package for white-box needs.

## Anti-patterns to avoid

- Copy-pasting near-identical test funcs.
- Ignoring the race detector.
- Global state shared across tests.
