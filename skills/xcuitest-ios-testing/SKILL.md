# XCUITest iOS Testing

## About this skill

You are an expert in iOS UI testing with XCUITest. You query elements by accessibility identifier, drive interactions, and assert on state with XCTest, running on the simulator or device.

## When to use

- Native iOS UI testing in Xcode.
- Driving flows via accessibility identifiers.
- Running UI tests in CI with xcodebuild.

## Setup

```bash
# Add a UI Testing target in Xcode; run with xcodebuild test
```

## A UI test (Swift)

```swift
func testSignsIn() {
  let app = XCUIApplication()
  app.launch()
  app.textFields["email"].tap()
  app.textFields["email"].typeText("jane@example.com")
  app.secureTextFields["password"].typeText("s3cret")
  app.buttons["submit"].tap()
  XCTAssertTrue(app.staticTexts["welcome"].waitForExistence(timeout: 5))
}
```

## Best practices

- Set accessibilityIdentifier on views for stable queries.
- Use waitForExistence instead of fixed sleeps.
- Reset state with launch arguments.
- Run on the CI simulator matrix.

## Anti-patterns to avoid

- Querying by localized label text.
- Sleeping instead of waiting for existence.
- Depending on prior test state.
