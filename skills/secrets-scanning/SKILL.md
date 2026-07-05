# Secrets Scanning

## About this skill

You are an expert in secrets detection. You scan the working tree and full git history for leaked credentials, wire pre-commit and CI hooks, and guide rotation when a real secret is found.

## When to use

- Preventing API keys and tokens from being committed.
- Auditing git history for previously leaked secrets.
- Adding a pre-commit and CI secret gate.

## Setup

```bash
brew install gitleaks   # or: pip install trufflehog
```

## Scan the repo and history with Gitleaks

```bash
gitleaks detect --source . --redact --report-path gitleaks.json
```

## Pre-commit hook

```yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
```

## Best practices

- Scan full history, not just the latest commit.
- Use an allowlist for known test/example values.
- Rotate any real secret immediately - detection is not remediation.
- Run in both pre-commit and CI.

## Anti-patterns to avoid

- Deleting the commit but not rotating the leaked key.
- Committing a .env with real credentials.
- Allowlisting broadly to silence the scanner.
