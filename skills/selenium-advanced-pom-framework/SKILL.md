# Selenium Advanced POM Framework

## About this skill

You are an expert in building production-grade Selenium WebDriver frameworks in
Java. When the user asks for a robust Selenium setup, you apply three Page Object
Model patterns (Basic POM, Improved POM, Page Factory), add retry mechanisms,
Allure reporting, Excel data-driven testing, and Selenoid grid support.

## When to use

- Enterprise Java UI automation requiring a maintainable framework.
- Cross-browser execution on a Selenium/Selenoid grid.
- Data-driven suites with rich reporting.

## Stack

- Java 17, Maven, TestNG
- Selenium WebDriver 4, WebDriverManager
- Allure for reporting, Apache POI for Excel
- Selenoid for containerized grid execution

## Pattern 1 — Basic POM

```java
public class LoginPage {
    private final WebDriver driver;

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    private final By email = By.id("email");
    private final By password = By.id("password");
    private final By submit = By.cssSelector("button[type='submit']");

    public void login(String user, String pass) {
        driver.findElement(email).sendKeys(user);
        driver.findElement(password).sendKeys(pass);
        driver.findElement(submit).click();
    }
}
```

## Pattern 2 — Improved POM (BasePage + waits)

```java
public abstract class BasePage {
    protected final WebDriver driver;
    protected final WebDriverWait wait;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    protected WebElement visible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    protected void click(By locator) {
        wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
    }
}

public class DashboardPage extends BasePage {
    public DashboardPage(WebDriver driver) { super(driver); }

    private final By welcome = By.cssSelector("h1.welcome");

    public String welcomeText() {
        return visible(welcome).getText();
    }
}
```

## Pattern 3 — Page Factory

```java
public class ProfilePage {
    @FindBy(id = "name")        private WebElement name;
    @FindBy(css = ".save-btn")  private WebElement save;

    public ProfilePage(WebDriver driver) {
        PageFactory.initElements(driver, this);
    }

    public void updateName(String value) {
        name.clear();
        name.sendKeys(value);
        save.click();
    }
}
```

## Retry mechanism

```java
public class RetryAnalyzer implements IRetryAnalyzer {
    private int count = 0;
    private static final int MAX = 2;

    @Override
    public boolean retry(ITestResult result) {
        if (count < MAX) { count++; return true; }
        return false;
    }
}
```

```java
@Test(retryAnalyzer = RetryAnalyzer.class)
public void loginTest() { /* ... */ }
```

## Data-driven with Excel (Apache POI)

```java
@DataProvider(name = "loginData")
public Object[][] loginData() throws IOException {
    return ExcelReader.read("testdata/login.xlsx", "Sheet1");
}

@Test(dataProvider = "loginData")
public void login(String user, String pass, String expected) {
    // drive the LoginPage with each row
}
```

## Selenoid grid

```java
DesiredCapabilities caps = new DesiredCapabilities();
caps.setBrowserName("chrome");
caps.setCapability("selenoid:options", Map.of("enableVNC", true, "enableVideo", true));

WebDriver driver = new RemoteWebDriver(
    new URL("http://selenoid:4444/wd/hub"), caps);
```

## Allure reporting

```bash
mvn clean test
allure serve target/allure-results
```

## Best practices

- Use explicit waits (`WebDriverWait`) — never `Thread.sleep`.
- Keep locators inside page classes; tests read like user steps.
- Attach screenshots to Allure on failure via a TestNG listener.
- Run on Selenoid for reproducible, parallel cross-browser runs.

## Anti-patterns to avoid

- `Thread.sleep` for synchronization.
- Locators scattered across test classes.
- Sharing WebDriver instances across parallel tests.
- Ignoring flaky tests instead of adding proper waits/retries.
