# Vue Testing Utils

## About this skill

You are an expert in testing Vue components with Vue Test Utils (VTU), the
official testing library for Vue.js. When the user tests Vue components, you
mount them, interact via the wrapper API, mock props/emits/stores, and assert on
rendered output and emitted events.

## When to use

- Unit/integration testing of Vue 3 (or Vue 2) components.
- Verifying props, slots, emitted events, and reactive updates.
- Testing components in isolation with mocked dependencies.

## Setup

```bash
npm i -D @vue/test-utils vitest @vitejs/plugin-vue jsdom
```

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  test: { environment: "jsdom", globals: true },
});
```

## Mounting and querying

```typescript
import { mount } from "@vue/test-utils";
import Counter from "./Counter.vue";

it("increments the count on click", async () => {
  const wrapper = mount(Counter, { props: { start: 0 } });

  expect(wrapper.text()).toContain("Count: 0");

  await wrapper.get("button").trigger("click");

  expect(wrapper.text()).toContain("Count: 1");
});
```

## Props and slots

```typescript
it("renders the title prop and default slot", () => {
  const wrapper = mount(Card, {
    props: { title: "Hello" },
    slots: { default: "<p>Body content</p>" },
  });

  expect(wrapper.get("h2").text()).toBe("Hello");
  expect(wrapper.html()).toContain("Body content");
});
```

## Emitted events

```typescript
it("emits submit with the form payload", async () => {
  const wrapper = mount(LoginForm);

  await wrapper.get('input[type="email"]').setValue("jane@example.com");
  await wrapper.get("form").trigger("submit.prevent");

  const submitted = wrapper.emitted("submit");
  expect(submitted).toBeTruthy();
  expect(submitted![0][0]).toMatchObject({ email: "jane@example.com" });
});
```

## Mocking stores and globals

```typescript
import { createTestingPinia } from "@pinia/testing";

const wrapper = mount(Dashboard, {
  global: {
    plugins: [createTestingPinia()],
    stubs: { RouterLink: true },
    mocks: { $t: (msg: string) => msg },
  },
});
```

## Async updates

```typescript
it("shows data after fetch resolves", async () => {
  const wrapper = mount(UserList);
  await flushPromises();
  expect(wrapper.findAll("li")).toHaveLength(3);
});
```

## Best practices

- Query by accessible selectors/roles where possible.
- Use `await` on `trigger`/`setValue` so the DOM updates before asserting.
- Assert on emitted events rather than internal method calls.
- Stub child components (`stubs`) to keep unit tests focused.
- Use `flushPromises()` for pending async work.

## Anti-patterns to avoid

- Reaching into `wrapper.vm` internals instead of testing behavior.
- Forgetting to `await` DOM-updating actions.
- Deep-mounting everything when a shallow/stubbed mount suffices.
