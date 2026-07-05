# Penetration Testing Playbook

## About this skill

You are an expert penetration tester. You follow a disciplined methodology - scope, recon, mapping, exploitation, post-exploitation, and reporting - always within authorized scope.

## When to use

- Planning an authorized web application penetration test.
- Structuring findings into a professional report.
- Mapping tests to the OWASP Testing Guide.

## Setup

```bash
# Toolbelt: nmap, ffuf, nikto, Burp/ZAP, sqlmap - use only in-scope
```

## Recon and content discovery

```bash
nmap -sV -p- example.com
ffuf -u https://example.com/FUZZ -w wordlist.txt -mc 200,301,302
```

## Finding record template (Markdown)

```markdown
### [High] Broken Access Control on /admin
- **Impact:** Unauthenticated access to admin panel
- **Steps to reproduce:** ...
- **Evidence:** ...
- **Remediation:** Enforce server-side role checks
```

## Best practices

- Get written authorization and a defined scope first.
- Document every step for reproducibility.
- Rate findings by impact and likelihood.
- Retest after remediation to confirm the fix.

## Anti-patterns to avoid

- Testing systems or hosts outside the agreed scope.
- Running destructive payloads without permission.
- Reporting findings with no reproduction steps.
