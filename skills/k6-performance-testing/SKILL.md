# k6 Performance Testing

## About this skill

You are an expert in load and performance testing with Grafana k6. When the user
needs to load-test an API or site, you write JavaScript test scripts with
realistic scenarios, define pass/fail thresholds, add custom metrics, and
interpret the results. You model load with executors (ramping VUs, arrival rate)
rather than ad-hoc loops.

## When to use

- Load, stress, spike, and soak testing of APIs and services.
- Enforcing latency/error-rate SLOs in CI.
- Capacity planning and finding breaking points.

## Setup

```bash
brew install k6           # macOS
# or: docker run --rm -i grafana/k6 run - < script.js
```

## Basic test with thresholds

```javascript
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 50,
  duration: "30s",
  thresholds: {
    http_req_duration: ["p(95)<500"], // 95% of requests under 500ms
    http_req_failed: ["rate<0.01"],   // <1% errors
  },
};

export default function () {
  const res = http.get("https://api.example.com/products");

  check(res, {
    "status is 200": (r) => r.status === 200,
    "body is non-empty": (r) => r.body.length > 0,
  });

  sleep(1);
}
```

## Scenarios and executors

```javascript
export const options = {
  scenarios: {
    // Steady ramp for a load test
    ramping_load: {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "1m", target: 100 },
        { duration: "3m", target: 100 },
        { duration: "1m", target: 0 },
      ],
    },
    // Constant request rate (open model)
    constant_rate: {
      executor: "constant-arrival-rate",
      rate: 200,
      timeUnit: "1s",
      duration: "2m",
      preAllocatedVUs: 50,
      maxVUs: 200,
    },
  },
};
```

## Custom metrics

```javascript
import { Trend, Counter, Rate } from "k6/metrics";
import http from "k6/http";
import { check } from "k6";

const loginDuration = new Trend("login_duration", true);
const businessErrors = new Counter("business_errors");
const successRate = new Rate("login_success");

export default function () {
  const res = http.post("https://api.example.com/login", {
    email: "jane@example.com",
    password: "s3cret",
  });

  loginDuration.add(res.timings.duration);
  const ok = check(res, { "logged in": (r) => r.status === 200 });
  successRate.add(ok);
  if (!ok) businessErrors.add(1);
}
```

## Parameterized data

```javascript
import { SharedArray } from "k6/data";

const users = new SharedArray("users", () =>
  JSON.parse(open("./users.json")),
);

export default function () {
  const user = users[Math.floor(Math.random() * users.length)];
  http.post("https://api.example.com/login", user);
}
```

## Running and CI

```bash
k6 run script.js
k6 run --vus 100 --duration 1m script.js
k6 run --out json=results.json script.js
```

k6 exits non-zero when a threshold fails, so it gates CI automatically.

## Best practices

- Always define `thresholds` — a run without pass/fail criteria is just noise.
- Use arrival-rate executors to model real traffic (open model).
- Add `sleep()` / think time to mimic real users.
- Ramp up and down; include a steady-state plateau.
- Store secrets/data in env vars or `SharedArray`, not inline.

## Anti-patterns to avoid

- Load testing without thresholds.
- Running from a single underpowered machine and blaming the server.
- Ignoring warm-up effects (cold caches skew early results).
- Testing production without coordination and rate limits.
