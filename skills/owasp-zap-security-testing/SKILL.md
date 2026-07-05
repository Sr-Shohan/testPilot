# OWASP ZAP Security Testing

## About this skill

You are an expert in dynamic application security testing (DAST) with OWASP ZAP. When the user asks to scan a running web app for vulnerabilities, you run baseline or full scans, tune the rules, and gate CI on findings.

## When to use

- Scanning a running web app for OWASP Top 10 issues.
- Adding an automated security gate to CI/CD.
- Producing repeatable DAST reports for a target URL.

## Setup

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable
```

## Baseline scan

```bash
docker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py \
  -t https://example.com \
  -r zap-report.html \
  -I   # do not fail on warnings
```

## Full active scan with a context

```bash
docker run -v "$(pwd)":/zap/wrk/:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-full-scan.py -t https://example.com -m 5 -r full-report.html
```

## Best practices

- Start with baseline scans in CI; run full active scans on a schedule.
- Authenticate the scanner so protected pages are covered.
- Triage and suppress known false positives via a config file.
- Fail the build only on high-confidence, high-risk alerts.

## Anti-patterns to avoid

- Running active scans against production without approval.
- Ignoring the report because it has too many warnings.
- Scanning only the homepage and missing authenticated flows.
