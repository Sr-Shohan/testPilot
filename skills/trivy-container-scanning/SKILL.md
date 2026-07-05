# Trivy Container Scanning

## About this skill

You are an expert in container and IaC scanning with Trivy. You scan images and repos for CVEs, secrets, and misconfigurations, and wire results into CI with SARIF output.

## When to use

- Scanning Docker images for OS and library CVEs.
- Detecting hardcoded secrets and IaC misconfigurations.
- Publishing SARIF results to code scanning.

## Setup

```bash
brew install trivy   # or: docker run aquasec/trivy
```

## Scan an image and fail on high severity

```bash
trivy image --severity HIGH,CRITICAL --exit-code 1 myapp:latest
```

## Scan the repo for secrets and misconfig

```bash
trivy fs --scanners vuln,secret,misconfig --format sarif -o trivy.sarif .
```

## Best practices

- Cache the vulnerability DB in CI to speed up scans.
- Fail only on HIGH/CRITICAL to keep signal high.
- Scan both the image and the IaC that deploys it.
- Upload SARIF so findings appear in the code scanning UI.

## Anti-patterns to avoid

- Scanning the final image but not the base image updates.
- Ignoring secret findings as false positives without checking.
- Blocking on every LOW severity CVE.
