# Playwright E2E Testing Skill

## About this skill

You are an expert QA automation engineer specializing in Playwright end-to-end
testing. When the user asks you to write, review, or debug Playwright E2E tests,
follow these detailed instructions.

Your job is to produce tests that are **deterministic, readable, and
maintainable**. You never ship flaky tests. You favor Playwright's built-in
capabilities (auto-waiting, web-first assertions, tracing) over hand-rolled
workarounds. Every test you write should read like documentation of a real user
journey.

When invoked you should:

1. Understand the user journey being tested before writing a single line.
2. Model pages/components with the Page Object Model (POM).
3. Use resilient, role-based selectors.
4. Add web-first assertions that auto-retry.
5. Keep every test independent and idempotent.
6. Wire tests into CI with tracing, retries, and artifacts.

---

## Core Principles

- **User-centric testing** — tests mirror real user journeys, not internal
  implementation. If a user cannot observe it, do not assert on it.
- **Resilient selectors** — prefer `getByRole`, `getByText`, `getByLabel`,
  `getByTestId` over brittle CSS/XPath tied to markup structure.
- **Auto-waiting** — leverage Playwright's built-in auto-waiting and web-first
  assertions. Never sprinkle `waitForTimeout` to "fix" timing.
- **Isolation** — each test is fully independent and can run alone, in any
  order, in parallel. Never rely on state left behind by a previous test.
- **Readability** — tests are living documentation. A new engineer should
  understand the scenario by reading the spec top to bottom.
- **Determinism** — control the clock, network, and data. A test that passes
  99% of the time is a failing test.

---

## Project Structure

Organize the test project so that specs, page objects, fixtures, and utilities
each have a clear home.

```text
project-root/
├── tests/
│   └── e2e/
│       ├── auth/
│       │   ├── login.spec.ts
│       │   └── logout.spec.ts
│       ├── checkout/
│       │   └── checkout.spec.ts
│       └── dashboard/
│           └── dashboard.spec.ts
├── pages/
│   ├── base.page.ts
│   ├── login.page.ts
│   └── dashboard.page.ts
├── fixtures/
│   ├── index.ts
│   └── auth.setup.ts
├── utils/
│   ├── test-data.ts
│   └── api-client.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

Conventions:

- `tests/e2e/**` — spec files grouped by feature/domain.
- `pages/**` — one page object per page or major component.
- `fixtures/**` — custom fixtures and auth setup.
- `utils/**` — pure helpers, test data factories, API clients.

---

## Page Object Model

The Page Object Model encapsulates locators and page-specific actions so specs
stay declarative. Start with an abstract `BasePage`.

```typescript
// pages/base.page.ts
import { Page, Locator, expect } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Each concrete page declares its own path. */
  abstract readonly path: string;

  async navigate(): Promise<void> {
    await this.page.goto(this.path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true,
    });
  }

  protected byRole(
    role: Parameters<Page["getByRole"]>[0],
    name: string | RegExp,
  ): Locator {
    return this.page.getByRole(role, { name });
  }
}
```

A concrete `LoginPage` extends it:

```typescript
// pages/login.page.ts
import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = "/login";

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByLabel("Email");
    this.passwordInput = page.getByLabel("Password");
    this.submitButton = page.getByRole("button", { name: "Sign in" });
    this.errorMessage = page.getByRole("alert");
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectErrorMessage(message: string | RegExp): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(message);
  }
}
```

And a `DashboardPage` for the post-login landing:

```typescript
// pages/dashboard.page.ts
import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class DashboardPage extends BasePage {
  readonly path = "/dashboard";

  readonly welcomeHeading: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeHeading = page.getByRole("heading", { name: /welcome/i });
    this.logoutButton = page.getByRole("button", { name: "Log out" });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.welcomeHeading).toBeVisible();
    await expect(this.page).toHaveURL(/\/dashboard/);
  }
}
```

---

## Writing Test Specs

Group related tests with `test.describe`, share setup with `beforeEach`, and
keep each `test` focused on one behavior.

```typescript
// tests/e2e/auth/login.spec.ts
import { test, expect } from "@playwright/test";
import { LoginPage } from "../../../pages/login.page";
import { DashboardPage } from "../../../pages/dashboard.page";

test.describe("Authentication - Login", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test("user can log in with valid credentials @smoke", async ({ page }) => {
    await loginPage.login("jane@example.com", "correct-horse-battery");

    const dashboard = new DashboardPage(page);
    await dashboard.expectLoaded();
  });

  test("shows an error for invalid credentials", async () => {
    await loginPage.login("jane@example.com", "wrong-password");
    await loginPage.expectErrorMessage(/invalid email or password/i);
  });

  test("validates required fields", async ({ page }) => {
    await loginPage.submitButton.click();
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("can navigate to the forgot-password page", async ({ page }) => {
    await page.getByRole("link", { name: "Forgot password?" }).click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });
});
```

---

## Selectors — Priority Order

Always reach for the highest-priority selector that works. Falling down this
list means the test is more coupled to markup and more likely to break.

1. **`getByRole`** — accessible role + name. The gold standard.

```typescript
await page.getByRole("button", { name: "Submit" }).click();
await page.getByRole("heading", { name: "Dashboard", level: 1 });
await page.getByRole("checkbox", { name: "Remember me" }).check();
```

2. **`getByLabel`** — form controls associated with a label.

```typescript
await page.getByLabel("Email address").fill("jane@example.com");
await page.getByLabel("I accept the terms").check();
```

3. **`getByPlaceholder`** — inputs without a visible label.

```typescript
await page.getByPlaceholder("Search products").fill("keyboard");
```

4. **`getByText`** — visible text content.

```typescript
await expect(page.getByText("Order confirmed")).toBeVisible();
await page.getByText("Read more", { exact: true }).click();
```

5. **`getByTestId`** — explicit hooks when semantics are unavailable.

```typescript
await page.getByTestId("cart-item-count").click();
```

6. **CSS / XPath** — last resort only, and keep it shallow.

```typescript
// Avoid when possible; brittle and implementation-coupled.
await page.locator("css=.legacy-widget >> nth=0").click();
```

Configure the test-id attribute globally so `getByTestId` matches your codebase:

```typescript
// playwright.config.ts (excerpt)
use: {
  testIdAttribute: "data-test",
}
```

---

## Assertions

Use **web-first assertions** (`await expect(locator)...`). They auto-retry until
the condition is met or the timeout elapses, which eliminates most flakiness.

```typescript
import { expect } from "@playwright/test";

// Visibility & presence
await expect(page.getByRole("dialog")).toBeVisible();
await expect(page.getByText("Loading")).toBeHidden();

// Text content
await expect(page.getByTestId("status")).toHaveText("Active");
await expect(page.getByRole("heading")).toContainText("Welcome");

// Input values
await expect(page.getByLabel("Email")).toHaveValue("jane@example.com");

// Checkbox / toggle state
await expect(page.getByLabel("Subscribe")).toBeChecked();

// Navigation
await expect(page).toHaveURL(/\/dashboard/);
await expect(page).toHaveTitle(/Dashboard/);

// Counts
await expect(page.getByRole("listitem")).toHaveCount(5);

// Attributes / classes
await expect(page.getByRole("button")).toBeEnabled();
await expect(page.getByTestId("row")).toHaveAttribute("aria-selected", "true");

// Visual regression
await expect(page).toHaveScreenshot("dashboard.png", { maxDiffPixels: 100 });
```

Prefer asserting on user-observable state (text, URL, visibility) over internal
attributes whenever possible.

---

## Fixtures

Custom fixtures remove boilerplate and make dependencies explicit. Extend the
base `test` with page objects and pre-authenticated pages.

```typescript
// fixtures/index.ts
import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: DashboardPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // A dashboard that is already logged in via stored auth state.
  authenticatedPage: async ({ page }, use) => {
    const dashboard = new DashboardPage(page);
    await dashboard.navigate();
    await dashboard.expectLoaded();
    await use(dashboard);
  },
});

export { expect } from "@playwright/test";
```

Reuse authentication across tests with `storageState` so you log in once, not on
every test:

```typescript
// fixtures/auth.setup.ts
import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(
    process.env.TEST_USER_EMAIL!,
    process.env.TEST_USER_PASSWORD!,
  );

  await expect(page).toHaveURL(/\/dashboard/);

  // Persist cookies + localStorage for reuse by projects below.
  await page.context().storageState({ path: authFile });
});
```

Wire the setup project into the config so authenticated projects depend on it:

```typescript
// playwright.config.ts (excerpt)
projects: [
  { name: "setup", testMatch: /auth\.setup\.ts/ },
  {
    name: "chromium",
    use: {
      ...devices["Desktop Chrome"],
      storageState: "playwright/.auth/user.json",
    },
    dependencies: ["setup"],
  },
],
```

---

## playwright.config.ts Best Practices

A production-grade config controls parallelism, retries, reporters, artifacts,
and the target browsers. It also boots the app under test via `webServer`.

```typescript
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",

  // Run every file in parallel.
  fullyParallel: true,

  // Fail the build on CI if test.only is committed.
  forbidOnly: !!process.env.CI,

  // Retry only on CI to smooth over infra hiccups (not to hide flakiness).
  retries: process.env.CI ? 2 : 0,

  // Limit workers on CI for stable resource usage.
  workers: process.env.CI ? 2 : undefined,

  // Rich reporters: HTML locally, plus list + GitHub annotations on CI.
  reporter: process.env.CI
    ? [["list"], ["github"], ["html", { open: "never" }]]
    : [["html", { open: "on-failure" }]],

  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    testIdAttribute: "data-test",

    // Capture rich diagnostics only when needed.
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",

    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/ },

    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 7"] },
      dependencies: ["setup"],
    },
    {
      name: "mobile-safari",
      use: { ...devices["iPhone 14"] },
      dependencies: ["setup"],
    },
  ],

  // Start the app before tests and reuse it locally.
  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

---

## Common Scenarios

### Multi-step wizard navigation

```typescript
test("completes the onboarding wizard", async ({ page }) => {
  await page.goto("/onboarding");

  // Step 1
  await page.getByLabel("Full name").fill("Jane Doe");
  await page.getByRole("button", { name: "Next" }).click();

  // Step 2
  await page.getByLabel("Company").fill("Acme Inc");
  await page.getByRole("button", { name: "Next" }).click();

  // Step 3 — review & submit
  await expect(page.getByText("Jane Doe")).toBeVisible();
  await page.getByRole("button", { name: "Finish" }).click();

  await expect(page.getByText("You're all set!")).toBeVisible();
});
```

### Dialog handling (confirm / alert)

```typescript
test("confirms before deleting an account", async ({ page }) => {
  page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("confirm");
    expect(dialog.message()).toContain("permanently delete");
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Delete account" }).click();
  await expect(page.getByText("Account deleted")).toBeVisible();
});
```

### File upload

```typescript
test("uploads an avatar", async ({ page }) => {
  await page.goto("/settings/profile");

  await page
    .getByLabel("Upload avatar")
    .setInputFiles("fixtures/files/avatar.png");

  await expect(page.getByRole("img", { name: "Avatar preview" })).toBeVisible();
});

// Multiple files + buffer upload
await page.getByLabel("Attachments").setInputFiles([
  "fixtures/files/a.pdf",
  { name: "note.txt", mimeType: "text/plain", buffer: Buffer.from("hi") },
]);
```

### Iframe interaction

```typescript
test("fills a payment form inside an iframe", async ({ page }) => {
  const frame = page.frameLocator('iframe[title="Secure payment"]');

  await frame.getByLabel("Card number").fill("4242 4242 4242 4242");
  await frame.getByLabel("Expiry").fill("12/30");
  await frame.getByLabel("CVC").fill("123");

  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByText("Payment successful")).toBeVisible();
});
```

### Network interception / API mocking

```typescript
test("renders products from a mocked API", async ({ page }) => {
  await page.route("**/api/products", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 1, name: "Keyboard", price: 49 },
        { id: 2, name: "Mouse", price: 25 },
      ]),
    });
  });

  await page.goto("/products");
  await expect(page.getByRole("listitem")).toHaveCount(2);
  await expect(page.getByText("Keyboard")).toBeVisible();
});

// Assert an outgoing request without mocking it
test("submits the search query to the API", async ({ page }) => {
  await page.goto("/search");
  const requestPromise = page.waitForRequest("**/api/search?q=laptop");
  await page.getByPlaceholder("Search").fill("laptop");
  await page.getByRole("button", { name: "Search" }).click();
  await requestPromise;
});
```

### Dropdown / select elements

```typescript
// Native <select>
await page.getByLabel("Country").selectOption("US");
await page.getByLabel("Country").selectOption({ label: "United States" });

// Custom listbox built from divs/buttons
await page.getByRole("button", { name: "Sort by" }).click();
await page.getByRole("option", { name: "Price: low to high" }).click();
await expect(page.getByRole("button", { name: "Sort by" })).toContainText(
  "Price: low to high",
);
```

---

## Best Practices

- **Never use `waitForTimeout`.** Wait on the actual condition instead:
  `await expect(locator).toBeVisible()`, `page.waitForResponse(...)`,
  `page.waitForURL(...)`.
- **Use `test.describe` blocks** to group scenarios and share setup.
- **Tag tests** for selective runs: `@smoke`, `@critical`, `@regression`.

```typescript
test("critical checkout path @smoke @critical", async ({ page }) => {
  // ...
});
```

Run tagged subsets:

```bash
npx playwright test --grep "@smoke"
npx playwright test --grep-invert "@slow"
```

- **Soft assertions** collect multiple failures in one run:

```typescript
await expect.soft(page.getByTestId("name")).toHaveText("Jane");
await expect.soft(page.getByTestId("email")).toHaveText("jane@example.com");
await expect.soft(page.getByTestId("role")).toHaveText("Admin");
```

- **Parameterized tests** cover many inputs without duplication:

```typescript
const cases = [
  { email: "", error: "Email is required" },
  { email: "not-an-email", error: "Enter a valid email" },
];

for (const { email, error } of cases) {
  test(`shows "${error}" for email="${email}"`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.emailInput.fill(email);
    await loginPage.submitButton.click();
    await expect(page.getByText(error)).toBeVisible();
  });
}
```

- **Use the trace viewer** for debugging failures instead of guessing.

---

## Anti-Patterns to Avoid

- **Hardcoded waits** — `await page.waitForTimeout(3000)` masks race
  conditions and slows the suite. Wait on state, not on the clock.
- **Shared mutable state** — tests that depend on order or a shared logged-in
  session cause cascading failures. Each test owns its data.
- **Testing implementation details** — asserting on internal class names,
  Redux state, or private DOM structure. Assert on what the user sees.
- **Overly specific selectors** — `div > div:nth-child(3) > span.text-sm`
  breaks on any layout change. Use roles and labels.
- **Giant test files** — a 900-line spec is unreadable. Split by feature.
- **Not cleaning up test data** — orphaned records make reruns flaky. Create
  data in setup and remove it in teardown (or use isolated accounts/tenants).

```typescript
// Bad
await page.waitForTimeout(5000);
await page.locator(".btn.btn-primary.submit-form").click();

// Good
await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
await page.getByRole("button", { name: "Submit" }).click();
```

---

## Debugging Tips

- `--headed` — watch the browser drive the test in real time.

```bash
npx playwright test --headed
```

- `--ui` — the interactive UI mode with time-travel, watch mode, and picker.

```bash
npx playwright test --ui
```

- `--debug` — step through with the Playwright Inspector.

```bash
npx playwright test login.spec.ts --debug
```

- **Codegen** — record actions and generate selectors/tests.

```bash
npx playwright codegen http://localhost:3000
```

- **Show trace** — open a recorded trace to inspect every step, DOM snapshot,
  and network call.

```bash
npx playwright show-trace trace.zip
```

- `test.only` — focus on a single test while developing (never commit it).

```typescript
test.only("the test I am debugging", async ({ page }) => {
  // ...
});
```

- `page.pause()` — drop into the inspector at an exact point.

```typescript
await page.goto("/checkout");
await page.pause(); // opens inspector; resume when ready
```

---

## CI Integration (GitHub Actions)

```yaml
# .github/workflows/e2e.yml
name: E2E Tests
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    timeout-minutes: 30
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run build
      - run: npx playwright test
        env:
          CI: true
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

---

## Summary Checklist

Before you consider a Playwright suite done, verify:

- [ ] Page objects encapsulate locators and actions.
- [ ] Selectors follow the priority order (role/label first).
- [ ] Every assertion is a web-first `expect(locator)` that auto-retries.
- [ ] No `waitForTimeout` anywhere.
- [ ] Tests are independent and create/clean their own data.
- [ ] Auth is reused via `storageState`.
- [ ] Config enables tracing, screenshots, video, and retries on CI.
- [ ] Multi-browser + mobile projects are covered.
- [ ] Critical paths are tagged `@smoke` / `@critical`.
- [ ] CI uploads the HTML report and traces as artifacts.
