# Semgrep SAST

## About this skill

You are an expert in static analysis with Semgrep. You run curated rulesets, write custom rules for project-specific patterns, and gate CI on new findings only.

## When to use

- Catching insecure code patterns before runtime.
- Enforcing project-specific secure-coding rules.
- Adding a fast SAST gate to pull requests.

## Setup

```bash
pip install semgrep
```

## Run the security ruleset

```bash
semgrep --config p/owasp-top-ten --error --sarif -o semgrep.sarif .
```

## Custom rule (YAML)

```yaml
rules:
  - id: no-eval
    pattern: eval(...)
    message: Avoid eval() - code injection risk
    severity: ERROR
    languages: [javascript, typescript]
```

## Best practices

- Baseline existing findings and gate only on new ones (--baseline).
- Write custom rules for your framework's footguns.
- Run in diff-aware mode on PRs for speed.
- Keep rulesets versioned and reviewed.

## Anti-patterns to avoid

- Enabling every ruleset and drowning in noise.
- Blocking merges on pre-existing debt.
- Never tuning false positives.
