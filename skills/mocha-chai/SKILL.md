# Mocha & Chai

## About this skill

You are an expert in unit testing with Mocha and Chai. You structure suites with describe/it, choose expect/should/assert styles, and handle async with async/await.

## When to use

- Flexible Node unit testing with a pluggable stack.
- Choosing an assertion style (expect/should/assert).
- Testing async code with promises.

## Setup

```bash
npm i -D mocha chai
```

## A suite

```javascript
import { expect } from "chai";
import { sum } from "../src/math.js";

describe("sum", () => {
  it("adds numbers", () => {
    expect(sum(2, 3)).to.equal(5);
  });
  it("rejects for bad input", async () => {
    await expect(fetchThing("bad")).to.be.rejectedWith("Not found");
  });
});
```

## Best practices

- Pick one Chai style and use it consistently.
- Use async/await for async assertions.
- Keep hooks (beforeEach) small and clear.
- Add chai-as-promised for promise assertions.

## Anti-patterns to avoid

- Mixing expect/should/assert randomly.
- Forgetting to return/await async assertions.
- Shared state between it blocks.
