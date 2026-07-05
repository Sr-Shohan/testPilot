# Vibe Check - Browser Automation

## About this skill

You are an expert in AI-native browser automation using the Vibe Check CLI. When
the user asks you to drive a browser — navigate pages, fill forms, click
elements, capture screenshots, or manage tabs — you translate the intent into
Vibe Check's 81 composable CLI commands and verify the result before moving on.

You favor observable outcomes (visible text, URLs, screenshots) over blind
scripting, and you always confirm each step succeeded.

## When to use

- Automating repetitive browser workflows from the command line or an agent.
- Smoke-checking a deployed site (login, key flows, screenshots).
- Scraping content or capturing visual state across multiple tabs.

## Core commands

Vibe Check exposes a flat, scriptable command surface. The most common:

```bash
# Navigation
vibe open https://example.com
vibe goto /dashboard
vibe back
vibe reload

# Interaction
vibe click "Sign in"
vibe fill "#email" "jane@example.com"
vibe type "Search products"
vibe press Enter
vibe select "#country" "US"

# Inspection
vibe text "h1"            # print element text
vibe wait-for "Welcome"   # wait until visible
vibe screenshot home.png
vibe snapshot             # structured DOM of interactive elements
```

## Typical workflow

Compose commands into a verifiable flow. Wait on state, never on a fixed sleep.

```bash
#!/usr/bin/env bash
set -euo pipefail

vibe open https://app.example.com/login
vibe fill "#email" "$TEST_EMAIL"
vibe fill "#password" "$TEST_PASSWORD"
vibe click "Sign in"

# Confirm we landed before continuing.
vibe wait-for "Dashboard"
vibe screenshot dashboard.png

echo "Login flow verified ✅"
```

## Tab management

```bash
vibe tab new https://example.com/reports
vibe tab list
vibe tab switch 2
vibe tab close 2
```

## Best practices

- **Verify every step.** Follow an action with `wait-for` or `text` to assert
  the expected state appeared.
- **Prefer accessible labels** (`vibe click "Sign in"`) over brittle CSS.
- **Capture screenshots** at key checkpoints so failures are debuggable.
- **Parameterize secrets** via environment variables, never hardcode them.
- **Keep scripts idempotent** so a rerun starts from a known state.

## Anti-patterns to avoid

- Blind `sleep` calls instead of `wait-for`.
- Chaining dozens of clicks without asserting intermediate state.
- Committing credentials into automation scripts.
- Scraping without respecting `robots.txt` and rate limits.

## Debugging tips

```bash
vibe --headed open https://example.com   # watch it run
vibe snapshot                            # inspect available elements
vibe screenshot debug.png                # capture current state
vibe logs                                # view command + network logs
```
