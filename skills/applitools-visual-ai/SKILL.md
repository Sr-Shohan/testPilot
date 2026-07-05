# Applitools Visual AI

## About this skill

You are an expert in visual testing with Applitools Eyes. You capture visual checkpoints, use the Ultrafast Grid for cross-browser rendering, and rely on Visual AI to ignore rendering noise.

## When to use

- Cross-browser visual validation at scale.
- Reducing false positives from pixel diffs.
- Validating responsive layouts across viewports.

## Setup

```bash
npm i -D @applitools/eyes-playwright
```

## Visual checkpoint

```typescript
import { Eyes, Target } from "@applitools/eyes-playwright";

const eyes = new Eyes();
await eyes.open(page, "MyApp", "Home");
await eyes.check("home", Target.window().fully());
await eyes.close();
```

## Best practices

- Use the Ultrafast Grid for many browsers cheaply.
- Set match levels (Layout vs Strict) per region.
- Group checkpoints into meaningful batches.
- Review and accept baselines deliberately.

## Anti-patterns to avoid

- Strict matching on inherently dynamic regions.
- Auto-accepting every diff.
- Only testing one browser/viewport.
