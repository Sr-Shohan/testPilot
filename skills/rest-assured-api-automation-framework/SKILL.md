# REST Assured API Automation Framework

## About this skill

You are an expert in building production-grade REST API automation frameworks in
Java with REST Assured. When the user asks for a robust API framework, you apply
POJO serialization with GSON, a PayloadManager pattern for request bodies, E2E
integration workflows using TestNG `ITestContext`, and Allure reporting.

## When to use

- Enterprise Java API automation with strong typing and reporting.
- End-to-end workflows that chain requests (create → read → update → delete).
- Data-driven, maintainable API suites.

## Stack

- Java 17, Maven, TestNG
- REST Assured, GSON (serialization), Allure (reporting)

## Base setup

```java
public class BaseTest {
    @BeforeClass
    public void setup() {
        RestAssured.baseURI = ConfigReader.get("base.uri");
        RestAssured.filters(new AllureRestAssured());
    }
}
```

## POJO serialization with GSON

```java
public class User {
    private String name;
    private String email;

    // constructors, getters, setters
    public User(String name, String email) {
        this.name = name;
        this.email = email;
    }
    // ...
}
```

## PayloadManager pattern

Centralize payload construction so tests stay declarative.

```java
public class PayloadManager {
    private static final Gson gson = new Gson();

    public User createUserPayload() {
        return new User("Jane Doe", "jane@example.com");
    }

    public String toJson(Object payload) {
        return gson.toJson(payload);
    }

    public <T> T fromJson(String json, Class<T> type) {
        return gson.fromJson(json, type);
    }
}
```

## CRUD requests

```java
public class UserApiTest extends BaseTest {
    private final PayloadManager payload = new PayloadManager();

    @Test
    public void createUser(ITestContext context) {
        User user = payload.createUserPayload();

        Response res = given()
            .contentType(ContentType.JSON)
            .body(payload.toJson(user))
        .when()
            .post("/users")
        .then()
            .statusCode(201)
            .body("email", equalTo("jane@example.com"))
            .extract().response();

        // Share the new id across the E2E workflow.
        context.setAttribute("userId", res.jsonPath().getString("id"));
    }
}
```

## E2E workflow with ITestContext

```java
@Test(dependsOnMethods = "createUser")
public void getUser(ITestContext context) {
    String userId = (String) context.getAttribute("userId");

    given()
        .pathParam("id", userId)
    .when()
        .get("/users/{id}")
    .then()
        .statusCode(200)
        .body("name", equalTo("Jane Doe"));
}

@Test(dependsOnMethods = "getUser")
public void deleteUser(ITestContext context) {
    String userId = (String) context.getAttribute("userId");
    given().pathParam("id", userId)
    .when().delete("/users/{id}")
    .then().statusCode(204);
}
```

## Schema and header validation

```java
given()
    .header("Authorization", "Bearer " + token)
.when()
    .get("/users/1")
.then()
    .statusCode(200)
    .header("Content-Type", containsString("application/json"))
    .body(matchesJsonSchemaInClasspath("schemas/user-schema.json"));
```

## Allure reporting

```bash
mvn clean test
allure serve target/allure-results
```

## Best practices

- Serialize/deserialize with POJOs + GSON, not hand-built JSON strings.
- Centralize payloads in a PayloadManager; keep tests about behavior.
- Pass state between chained tests via `ITestContext`, not static fields.
- Validate status, headers, body, and JSON schema.
- Read config/secrets from properties/env, never hardcode.

## Anti-patterns to avoid

- Building JSON with string concatenation.
- Sharing state via mutable static variables.
- Asserting only status codes.
- Order-dependent tests without explicit `dependsOnMethods`.
