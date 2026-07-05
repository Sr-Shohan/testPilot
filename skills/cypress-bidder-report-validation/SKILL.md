# Cypress Bidder Report Data Validation Skill

## About this skill

You are an expert QA engineer specializing in Cypress bidder E2E tests with DSP
report API validation. When the user asks you to write or review a bidder
end-to-end test that validates campaign reporting data, follow these
instructions precisely.

The goal is to prove that **what happened on the demo page** (ad delivery,
viewability, clicks/plays) is **accurately reflected in the DSP report API**
after event processing. You start a campaign, drive real delivery on a demo
page, wait for the pipeline to settle, then fetch the report and validate every
metric and formula.

---

## When to use

- Validating banner/video campaign report data after demo page delivery.
- Asserting that **viewability** and **CTR** formulas match the values returned
  by the report API.
- Funnel consistency checks across the delivery funnel:
  `bids ≥ impressions ≥ views` and `reach ≤ impressions`.

Do **not** use this skill for pure UI dashboard assertions — it is specifically
about API-level report data integrity after real delivery.

---

## Test Structure (two `it` blocks)

Split the flow into **two separate `it` blocks** so that delivery and validation
are independently readable and debuggable.

1. **Delivery block** — start the campaign via API, drive demo page delivery
   (render ads, scroll for viewability, perform clicks/plays), and stop the
   campaign in `afterEach`.
2. **Validation block** — wait ~90 seconds for event processing, fetch the
   report, and validate all metrics and formulas.

```javascript
describe("Bidder report validation - banner campaign", () => {
  const advertiserId = Cypress.env("ADVERTISER_ID");
  let campaignId;

  afterEach(() => {
    // Always stop the campaign so it does not keep spending.
    if (campaignId) {
      DashAPIRequest.stopCampaignUsingApiSafe(campaignId);
    }
  });

  it("delivers ads on the demo page", () => {
    DashAPIRequest.startCampaignUsingApi(advertiserId).then((id) => {
      campaignId = id;
      cy.wrap(campaignId).as("campaignId");
    });

    cy.visit("/demo/banner");
    scrollForViewability();
    cy.get('[data-test="ad-slot"]').first().click();
  });

  it("validates the report metrics after processing", function () {
    const campaignId = this.campaignId;

    // Allow the event pipeline to process delivery.
    cy.wait(90_000);

    DashAPIRequest.getCampaignReportUsingApi(campaignId, advertiserId).then(
      (report) => {
        validateReportMetrics(report);
      },
    );
  });
});
```

---

## Report API

- **Endpoint:** `GET /api/v1/report/campaigns/get`
- **Date range:** yesterday → today (`dateFrom`, `dateTo`) to guarantee the
  delivery window is included even across midnight boundaries.
- **Body:**

```json
{
  "campaignIds": [123456],
  "dateFrom": "2024-05-20",
  "dateTo": "2024-05-21",
  "byDate": false,
  "byCampaign": true,
  "advertiserId": 42
}
```

Helper to build the date range:

```javascript
function getReportDateRange() {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const fmt = (d) => d.toISOString().slice(0, 10); // YYYY-MM-DD
  return { dateFrom: fmt(yesterday), dateTo: fmt(today) };
}
```

---

## Metrics to validate

Validate both **presence/positivity**, **funnel ordering**, and **formula
correctness**.

- `bids`, `impressions`, `clicks`, `views`, `reach` are all `> 0`.
- `impressions ≤ bids`
- `views ≤ impressions`
- `reach ≤ impressions`
- `viewability = (views / impressions) × 100` — must match the API's
  `viewability` value **within ±0.05**.
- `ctr = (clicks / impressions) × 100` — must match the API's `ctr` value
  **within ±0.05**.
- `viewability ≤ 100%` and `ctr ≤ 100%`.

---

## Cypress patterns

### `DashAPIRequest` helper

Centralize all API interactions in a single helper so specs stay declarative.

```javascript
// support/dash-api-request.js
export class DashAPIRequest {
  static get baseUrl() {
    return Cypress.env("DASH_API_URL");
  }

  static get authHeaders() {
    return { Authorization: `Bearer ${Cypress.env("DASH_API_TOKEN")}` };
  }

  static startCampaignUsingApi(advertiserId) {
    return cy
      .request({
        method: "POST",
        url: `${this.baseUrl}/api/v1/campaigns/start`,
        headers: this.authHeaders,
        body: { advertiserId, status: "ACTIVE" },
      })
      .then((res) => {
        expect(res.status).to.eq(200);
        return res.body.campaignId;
      });
  }

  static stopCampaignUsingApiSafe(campaignId) {
    // "Safe" = never fail the run during teardown.
    return cy.request({
      method: "POST",
      url: `${this.baseUrl}/api/v1/campaigns/stop`,
      headers: this.authHeaders,
      body: { campaignIds: [campaignId] },
      failOnStatusCode: false,
    });
  }

  static getCampaignReportUsingApi(campaignId, advertiserId) {
    const { dateFrom, dateTo } = getReportDateRange();
    return cy
      .request({
        method: "GET",
        url: `${this.baseUrl}/api/v1/report/campaigns/get`,
        headers: this.authHeaders,
        body: {
          campaignIds: [campaignId],
          dateFrom,
          dateTo,
          byDate: false,
          byCampaign: true,
          advertiserId,
        },
      })
      .then((res) => {
        expect(res.status).to.eq(200);
        return res.body.rows[0];
      });
  }
}
```

### `scrollForViewability` helper (banner view events)

Banners only count as viewable once ≥50% of pixels are on screen for ≥1s, so
scroll each slot into view and dwell.

```javascript
function scrollForViewability() {
  cy.get('[data-test="ad-slot"]').each(($slot) => {
    cy.wrap($slot).scrollIntoView({ duration: 500 });
    // Dwell so the viewability timer fires the view beacon.
    cy.wait(1500);
  });
}
```

### Video: play ads one-by-one

For video creatives, play each ad individually with `scrollIntoView` and dwell
time long enough to fire the view/complete beacons.

```javascript
function playVideoAds() {
  cy.get('[data-test="video-ad"]').each(($video) => {
    cy.wrap($video).scrollIntoView({ duration: 500 });
    cy.wrap($video).find("video").then(([el]) => el.play());
    // Dwell for the quartile/view beacons to fire.
    cy.wait(6000);
  });
}
```

---

## Example assertions (JavaScript)

Use `closeTo` for rounded percentages, `at.most` for funnel ceilings, and
`greaterThan` for positivity. Never use exact equality for viewability/CTR.

```javascript
function validateReportMetrics(report) {
  const { bids, impressions, clicks, views, reach, viewability, ctr } = report;

  // Positivity — delivery actually happened.
  expect(bids, "bids").to.be.greaterThan(0);
  expect(impressions, "impressions").to.be.greaterThan(0);
  expect(clicks, "clicks").to.be.greaterThan(0);
  expect(views, "views").to.be.greaterThan(0);
  expect(reach, "reach").to.be.greaterThan(0);

  // Funnel consistency — each stage cannot exceed the one before it.
  expect(impressions, "impressions <= bids").to.be.at.most(bids);
  expect(views, "views <= impressions").to.be.at.most(impressions);
  expect(reach, "reach <= impressions").to.be.at.most(impressions);

  // Formula correctness — recompute and compare to the API value.
  const expectedViewability = (views / impressions) * 100;
  const expectedCtr = (clicks / impressions) * 100;

  expect(viewability, "viewability matches formula").to.be.closeTo(
    expectedViewability,
    0.05,
  );
  expect(ctr, "ctr matches formula").to.be.closeTo(expectedCtr, 0.05);

  // Percentage ceilings.
  expect(viewability, "viewability <= 100").to.be.at.most(100);
  expect(ctr, "ctr <= 100").to.be.at.most(100);
}
```

---

## Anti-patterns

- **Don't validate the report in the same `it` block as delivery.** Split them
  so a report failure is clearly distinct from a delivery failure, and so the
  90s wait does not muddy the delivery step.
- **Don't use exact equality for viewability/CTR.** The API rounds decimals;
  always compare with `closeTo(expected, 0.05)`.
- **Don't query the report without a wait time** for event processing. Events
  flow through a pipeline; querying immediately returns zeros or partial data.
  Wait ~90s (tune to your environment) before fetching.
- **Don't forget teardown.** Always stop the campaign in `afterEach` (using the
  "safe" variant) so a failed assertion never leaves a campaign spending.

---

## Summary Checklist

- [ ] Delivery and validation live in separate `it` blocks.
- [ ] Campaign is stopped in `afterEach` via `stopCampaignUsingApiSafe`.
- [ ] Report fetched with yesterday→today range, `byCampaign: true`.
- [ ] All base metrics asserted `> 0`.
- [ ] Funnel order asserted: `impressions ≤ bids`, `views ≤ impressions`,
      `reach ≤ impressions`.
- [ ] Viewability and CTR recomputed and matched within ±0.05.
- [ ] Percentages capped at 100.
- [ ] ~90s wait before fetching the report.
