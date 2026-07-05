# Screen Reader Testing

## About this skill

You are an expert in screen reader testing. You verify that content, structure, and interactions are announced correctly across NVDA, VoiceOver, and JAWS, and document issues with exact announcements.

## When to use

- Verifying critical flows work with a screen reader.
- Checking ARIA live regions and dynamic updates.
- Validating form errors are announced.

## Test matrix

```markdown
| Flow | NVDA + Firefox | VoiceOver + Safari | JAWS + Chrome |
| --- | --- | --- | --- |
| Login | pass | pass | pass |
| Checkout | fail: total not announced | pass | pass |
```

## Announce a dynamic update with a live region

```html
<div aria-live="polite" role="status">
  3 items added to your cart
</div>
```

## Best practices

- Test the actual OS/browser/SR combos your users use.
- Verify reading order matches visual order.
- Confirm status changes are announced via live regions.
- Record the exact announcement in each finding.

## Anti-patterns to avoid

- Assuming automated tools replace manual SR testing.
- Overusing aria-live so users are spammed.
- Adding ARIA that overrides native semantics.
