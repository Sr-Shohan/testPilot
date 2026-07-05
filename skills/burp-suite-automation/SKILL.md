# Burp Suite Automation

## About this skill

You are an expert in automating Burp Suite for security testing. You drive headless scans, use the REST API to launch and poll scans, and export findings for triage.

## When to use

- Automating authenticated web app scans with Burp.
- Integrating Burp scans into a pipeline via its REST API.
- Exporting and triaging scan issues programmatically.

## Setup

```bash
# Requires Burp Suite Enterprise/Professional with the REST API enabled
```

## Launch a scan via REST API

```bash
curl -X POST http://burp:1337/v0.1/scan \
  -H "Content-Type: application/json" \
  -d '{ "urls": ["https://example.com"] }'
```

## Poll scan status

```bash
curl http://burp:1337/v0.1/scan/1 | jq ".scan_status, .scan_metrics"
```

## Best practices

- Store API keys and credentials in the pipeline secret store.
- Scope scans tightly to in-scope hosts.
- Export issues as JSON and fail on severity thresholds.
- Reuse authenticated sessions via recorded login sequences.

## Anti-patterns to avoid

- Hardcoding Burp API keys in the repo.
- Scanning out-of-scope third-party domains.
- Treating every informational finding as a blocker.
