# Selenium Grid

## About this skill

You are an expert in running Selenium Grid. You stand up a hub and nodes with Docker, target the grid with RemoteWebDriver, and scale parallel cross-browser execution.

## When to use

- Self-hosting parallel cross-browser execution.
- Running many browsers/versions on your infra.
- Scaling Selenium tests horizontally.

## Setup

```bash
docker run -d -p 4444:4444 --shm-size=2g selenium/standalone-chrome
```

## Point tests at the grid (Node)

```javascript
const driver = new Builder()
  .usingServer("http://localhost:4444/wd/hub")
  .forBrowser("chrome")
  .build();
```

## Scale nodes with docker compose

```bash
docker compose -f selenium-grid.yml up --scale chrome=5
```

## Best practices

- Set shm-size to avoid Chrome crashes.
- Scale nodes to match your parallelism.
- Use Grid 4 (W3C) capabilities.
- Monitor node health and queue depth.

## Anti-patterns to avoid

- Under-provisioned nodes causing queue backups.
- Ignoring the /dev/shm size and crashing browsers.
- Running everything on a single node.
