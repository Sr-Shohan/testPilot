# Pytest Patterns

## About this skill

You are an expert in Python testing with pytest. When the user writes or reviews
Python tests, you apply idiomatic pytest patterns: fixtures for setup/teardown,
`parametrize` for data-driven cases, markers for selection, and plugins for
coverage and mocking.

## When to use

- Unit and integration testing of Python code.
- Data-driven testing across many input combinations.
- Managing setup/teardown and shared resources cleanly.

## Setup

```bash
pip install pytest pytest-cov pytest-mock
```

```ini
# pytest.ini
[pytest]
addopts = -ra -q --strict-markers
markers =
    smoke: quick sanity checks
    slow: long-running tests
testpaths = tests
```

## Basic tests

```python
# test_math.py
from myapp.math import add

def test_add_positive():
    assert add(2, 3) == 5

def test_add_raises_on_none():
    import pytest
    with pytest.raises(TypeError):
        add(None, 1)
```

## Fixtures

```python
# conftest.py
import pytest
from myapp.db import Database

@pytest.fixture
def db():
    database = Database(":memory:")
    database.migrate()
    yield database          # setup done, test runs here
    database.close()        # teardown

@pytest.fixture(scope="session")
def api_client():
    from myapp.client import Client
    return Client(base_url="http://localhost:8000")
```

```python
def test_user_persists(db):
    db.insert_user("jane")
    assert db.get_user("jane") is not None
```

## Parametrize

```python
import pytest
from myapp.slug import slugify

@pytest.mark.parametrize(
    "value,expected",
    [
        ("Hello World", "hello-world"),
        ("  trim  ", "trim"),
        ("A/B", "a-b"),
    ],
)
def test_slugify(value, expected):
    assert slugify(value) == expected
```

## Markers and selection

```python
@pytest.mark.smoke
def test_health_endpoint(api_client):
    assert api_client.get("/health").status_code == 200
```

```bash
pytest -m smoke            # only smoke tests
pytest -m "not slow"       # skip slow tests
pytest -k "slug and trim"  # by name expression
```

## Mocking with pytest-mock

```python
def test_sends_email(mocker):
    send = mocker.patch("myapp.mailer.send")
    notify_user("jane@example.com")
    send.assert_called_once_with("jane@example.com", subject="Welcome")
```

## Coverage

```bash
pytest --cov=myapp --cov-report=term-missing --cov-fail-under=85
```

## Best practices

- Put shared fixtures in `conftest.py`; scope them appropriately.
- Use `parametrize` instead of loops for data-driven tests.
- Register markers in config with `--strict-markers` to catch typos.
- Prefer `pytest.raises` for exception assertions.
- Keep fixtures small and composable.

## Anti-patterns to avoid

- Global state shared across tests.
- Overusing `scope="session"` for mutable fixtures.
- Asserting on logs/prints instead of return values.
- Skipping teardown (leaking DB connections, temp files).
