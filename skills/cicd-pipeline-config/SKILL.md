# CI/CD Pipeline Config

## About this skill

You are an expert in configuring automated testing in CI/CD pipelines. When the
user asks to run tests in CI, you produce clean, cached, parallelized pipelines
for GitHub Actions, Jenkins, or GitLab CI — with artifacts, matrix builds, and
merge gating. You fail fast, cache dependencies, and publish reports.

## When to use

- Running unit/integration/E2E tests automatically on push and PR.
- Gating merges on green pipelines and coverage thresholds.
- Parallelizing across browsers, Node versions, or shards.

## Principles

- **Fail fast** — lint and unit tests before slow E2E.
- **Cache** dependencies and browsers to speed runs.
- **Parallelize** with matrices/shards.
- **Publish artifacts** (reports, traces, coverage).
- **Gate merges** on required checks.

## GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        node: [18, 20]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: coverage-${{ matrix.node }}
          path: coverage/

  e2e:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run build && npm start &
      - run: npx wait-on http://localhost:3000
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
```

## Sharding E2E in parallel (GitHub Actions)

```yaml
  e2e:
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      # ...
      - run: npx playwright test --shard=${{ matrix.shard }}/4
```

## GitLab CI

```yaml
# .gitlab-ci.yml
stages: [test, e2e]

variables:
  npm_config_cache: "$CI_PROJECT_DIR/.npm"

cache:
  paths: [.npm/, node_modules/]

unit:
  stage: test
  image: node:20
  script:
    - npm ci
    - npm run lint
    - npm test -- --coverage
  coverage: '/Lines\s*:\s*(\d+\.\d+)%/'
  artifacts:
    paths: [coverage/]

e2e:
  stage: e2e
  image: mcr.microsoft.com/playwright:v1.48.0-jammy
  script:
    - npm ci
    - npm run build
    - npx playwright test
  artifacts:
    when: always
    paths: [playwright-report/]
```

## Jenkins (declarative)

```groovy
pipeline {
  agent { docker { image 'node:20' } }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Lint')    { steps { sh 'npm run lint' } }
    stage('Unit')    { steps { sh 'npm test -- --coverage' } }
    stage('E2E') {
      steps {
        sh 'npx playwright install --with-deps'
        sh 'npm run build'
        sh 'npx playwright test'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
      junit 'test-results/**/*.xml'
    }
  }
}
```

## Merge gating

- Mark unit + E2E jobs as **required status checks** on the protected branch.
- Enforce coverage thresholds so drops fail the build.
- Require the pipeline to pass before merge.

## Best practices

- Order stages fast → slow (lint → unit → E2E).
- Cache `node_modules` / npm and Playwright browsers.
- Upload reports/traces `always` so failures are debuggable.
- Use official Playwright Docker images to avoid browser install flakiness.
- Pin action/image versions for reproducibility.

## Anti-patterns to avoid

- Running slow E2E before cheap unit tests.
- No caching (every run reinstalls everything).
- Discarding artifacts on failure — the exact case you need them.
- Non-required checks that let red PRs merge.
