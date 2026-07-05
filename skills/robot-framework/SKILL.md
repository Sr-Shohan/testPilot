# Robot Framework

## About this skill

You are an expert in Robot Framework. You write keyword-driven, human-readable test cases using the Browser or SeleniumLibrary, and build reusable custom keywords.

## When to use

- Keyword-driven acceptance tests readable by non-devs.
- Web E2E with the Browser (Playwright) library.
- Building a reusable keyword library.

## Setup

```bash
pip install robotframework robotframework-browser
rfbrowser init
```

## A suite

```text
*** Settings ***
Library    Browser

*** Test Cases ***
User Can Log In
    New Page    http://localhost:3000/login
    Fill Text    id=email    jane@example.com
    Fill Text    id=password    s3cret
    Click    text=Sign in
    Get Text    h1    ==    Dashboard
```

## Best practices

- Extract reusable keywords for common steps.
- Prefer the Browser library for modern web apps.
- Tag tests for selective runs.
- Keep suites focused and data-driven with templates.

## Anti-patterns to avoid

- Copy-pasting steps instead of keywords.
- Sleep keywords instead of waiting on state.
- One giant suite with no tags.
