# Gatling Simulation

## About this skill

You are an expert in load testing with Gatling. You write code-first simulations with realistic injection profiles, checks, and assertions, and run them in CI.

## When to use

- Writing maintainable, version-controlled load tests.
- Modeling realistic open/closed injection profiles.
- Asserting on percentiles and error rates.

## Setup

```bash
# Use the Gatling bundle or the Maven/Gradle plugin
```

## Simulation (Java DSL)

```java
public class BasicSim extends Simulation {
  HttpProtocolBuilder http = http.baseUrl("https://api.example.com");
  ScenarioBuilder scn = scenario("Products")
    .exec(http("list").get("/products").check(status().is(200)));
  {
    setUp(scn.injectOpen(rampUsersPerSec(1).to(50).during(60)))
      .protocols(http)
      .assertions(global().responseTime().percentile(95).lt(500));
  }
}
```

## Best practices

- Model load with injection profiles, not fixed loops.
- Assert on p95/p99 and error rate, not averages.
- Keep simulations in version control alongside the app.
- Feed data via feeders for realistic variety.

## Anti-patterns to avoid

- Judging performance by mean response time only.
- One giant simulation instead of focused scenarios.
- Hardcoding data instead of using feeders.
