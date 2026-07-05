# Locust Load Testing

## About this skill

You are an expert in load testing with Locust. You define user behavior in Python, weight tasks, and scale with distributed workers, using the web UI or headless mode.

## When to use

- Writing load tests as Python code.
- Modeling weighted user behavior.
- Scaling load across distributed workers.

## Setup

```bash
pip install locust
```

## Locustfile

```python
from locust import HttpUser, task, between

class WebUser(HttpUser):
    wait_time = between(1, 3)

    @task(3)
    def list_products(self):
        self.client.get("/products")

    @task(1)
    def view_product(self):
        self.client.get("/products/1")
```

## Run headless

```bash
locust -f locustfile.py --headless -u 200 -r 20 -t 5m --host https://api.example.com
```

## Best practices

- Weight tasks to reflect real traffic mix.
- Use wait_time to simulate think time.
- Run distributed for meaningful load.
- Export CSV stats and watch failure ratio.

## Anti-patterns to avoid

- Equal task weights that misrepresent usage.
- No wait time, producing unrealistic bursts.
- Assuming one worker can generate enough load.
