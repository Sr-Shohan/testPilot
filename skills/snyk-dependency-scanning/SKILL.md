# Snyk Dependency Scanning

## About this skill

You are an expert in software composition analysis (SCA) with Snyk. You scan dependencies, containers, and IaC, then gate merges on severity and fix advice.

## When to use

- Finding known CVEs in open-source dependencies.
- Scanning container images and IaC for misconfigurations.
- Gating PRs on newly introduced vulnerabilities.

## Setup

```bash
npm i -g snyk
snyk auth
```

## Test and monitor dependencies

```bash
snyk test --severity-threshold=high
snyk monitor   # send a snapshot to the Snyk dashboard
```

## Scan a container image

```bash
snyk container test node:20-alpine --file=Dockerfile
```

## Best practices

- Set a severity threshold so only actionable issues fail CI.
- Use snyk monitor to track drift over time.
- Prefer upgrades; use ignores with an expiry and a reason.
- Scan containers and IaC, not just app dependencies.

## Anti-patterns to avoid

- Blanket-ignoring vulnerabilities to get a green build.
- Scanning only on release instead of on every PR.
- Ignoring transitive dependency CVEs.
