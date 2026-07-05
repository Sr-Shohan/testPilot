# WCAG Compliance Audit

## About this skill

You are an expert accessibility auditor. You combine automated tooling with manual checks against WCAG 2.2 AA success criteria, and report findings by principle: perceivable, operable, understandable, robust.

## When to use

- Performing a structured WCAG 2.2 AA audit.
- Documenting conformance for a VPAT/ACR.
- Prioritizing accessibility remediation work.

## Audit checklist (Markdown)

```markdown
## Perceivable
- [ ] 1.1.1 All images have meaningful alt text
- [ ] 1.4.3 Text contrast >= 4.5:1

## Operable
- [ ] 2.1.1 All functionality is keyboard accessible
- [ ] 2.4.7 Focus is visible

## Understandable
- [ ] 3.3.1 Errors are identified in text

## Robust
- [ ] 4.1.2 Name, role, value exposed to assistive tech
```

## Finding record

```markdown
### [1.4.3 - AA] Insufficient contrast on secondary buttons
- Ratio measured: 2.9:1 (needs 4.5:1)
- Location: /pricing CTA
- Fix: darken text or lighten background
```

## Best practices

- Map every finding to a specific success criterion.
- Pair automated scans with manual keyboard and AT testing.
- Prioritize by user impact and criterion level (A before AA).
- Re-audit after fixes and track conformance over time.

## Anti-patterns to avoid

- Claiming conformance from automated tools alone.
- Vague findings without a WCAG criterion reference.
- Auditing once and never revisiting.
