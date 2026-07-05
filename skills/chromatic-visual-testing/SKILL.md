# Chromatic Visual Testing

## About this skill

You are an expert in visual testing with Chromatic. You snapshot Storybook stories in the cloud, catch UI diffs on every PR, and manage the review/accept workflow.

## When to use

- Visual-testing every Storybook story automatically.
- Reviewing UI diffs as part of PRs.
- Cross-browser snapshots without local infra.

## Setup

```bash
npm i -D chromatic
```

## Publish and snapshot in CI

```bash
npx chromatic --project-token=$CHROMATIC_TOKEN --exit-zero-on-changes
```

## Story with a viewport parameter

```typescript
export const Mobile = {
  parameters: { chromatic: { viewports: [375, 1280] } },
};
```

## Best practices

- Snapshot meaningful story states and viewports.
- Gate PRs on accepted visual changes.
- Use TurboSnap to snapshot only changed stories.
- Keep stories deterministic (mock data/time).

## Anti-patterns to avoid

- Auto-accepting all changes without review.
- Nondeterministic stories causing noisy diffs.
- Snapshotting every trivial permutation.
