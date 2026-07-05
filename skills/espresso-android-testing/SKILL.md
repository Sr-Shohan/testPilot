# Espresso Android Testing

## About this skill

You are an expert in Android UI testing with Espresso. You use view matchers, actions, and assertions with Espresso's built-in synchronization for reliable on-device tests.

## When to use

- In-app Android UI testing on the JVM/device.
- Reliable tests via Espresso synchronization.
- Testing view state and interactions.

## Setup

```bash
// androidTestImplementation 'androidx.test.espresso:espresso-core'
```

## An Espresso test

```kotlin
@Test
fun signsIn() {
  onView(withId(R.id.email)).perform(typeText("jane@example.com"))
  onView(withId(R.id.password)).perform(typeText("s3cret"), closeSoftKeyboard())
  onView(withId(R.id.submit)).perform(click())
  onView(withId(R.id.welcome)).check(matches(isDisplayed()))
}
```

## Best practices

- Rely on Espresso's synchronization; avoid sleeps.
- Use withId/withText matchers for stable views.
- Register idling resources for async work.
- Keep tests hermetic with fake data.

## Anti-patterns to avoid

- Thread.sleep to wait for the UI.
- Testing against live network without idling resources.
- Matching localized text without care.
