# Dependency Vulnerability Audit

## About this skill

You are an expert in dependency auditing. You surface known CVEs with npm audit and OWASP Dependency-Check, prioritize by exploitability, and gate CI sensibly.

## When to use

- Auditing lockfiles for known vulnerabilities.
- Producing a CVE report for compliance.
- Gating CI on high-severity dependency issues.

## Setup

```bash
# npm audit ships with npm; Dependency-Check via its CLI or Docker
```

## Audit and fail on high severity

```bash
npm audit --audit-level=high
npm audit fix   # apply non-breaking upgrades
```

## OWASP Dependency-Check (Docker)

```bash
docker run --rm -v "$(pwd)":/src owasp/dependency-check \
  --scan /src --format SARIF --out /src/dc-report
```

## Best practices

- Gate on high/critical; review moderates during triage.
- Prefer version upgrades over transitive overrides.
- Regenerate the lockfile after fixes and re-audit.
- Track suppressions with justifications and expiry.

## Anti-patterns to avoid

- Running audit fix --force without reviewing breaking changes.
- Ignoring the audit because 'it's just dev dependencies'.
- Never re-auditing after adding new packages.
