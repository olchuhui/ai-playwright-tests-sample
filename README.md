# SoulTicket QA

Risk-based end-to-end and HTTP test suite for the **SoulTicket** ticket shop
(`Contact owner for the URL`), written in **TypeScript + Playwright Test**.

## What makes it different

| Idea | Implementation here |
|---|---|
| Story → risk → tests | `docs/stories/*.md` with ids, priorities and risk tables |
| Priority tagging | `meta(id, 'p0'/'p1'/'p2')` adds tags + `req` annotation; smoke = `@p0` |
| Traceability gate | `npm run trace` checks stories ↔ specs ↔ priorities |
| Hidden-error guard | `page` fixture fails tests on uncaught JS errors, console errors, first-party 4xx/5xx |
| Resilient locators | `firstVisible()` fallback chains + `locator-drift` annotations |
| Reporting | Playwright HTML, JUnit, and a custom Markdown summary in the GitHub job summary |
| Protocol checks | `http` project: route health, internal link crawl, SEO tags |
| Mobile | `mobile` project (Pixel 7) runs the `@p0` subset |
| AI-assisted | `.mcp.json` (Playwright MCP) + prompt in `docs/WORKFLOW.md` |

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Commands

```bash
npm test               # everything (ui + mobile @p0 + http)
npm run test:smoke     # @p0 only, all projects
npm run test:ui        # desktop UI specs
npm run test:mobile    # mobile @p0 specs
npm run test:http      # no-browser checks
npm run test:headed    # watch it run
npm run trace          # requirement traceability matrix + gate
npm run typecheck && npm run lint
npm run report         # open HTML report
```

## Layout

```
docs/stories/      user stories, acceptance criteria, risks
src/core/          meta(), firstVisible(), page watcher
src/pages/         page objects (Shell, Home, Events, Product, Cart, Login)
src/fixtures/      custom test with page objects + browser-issue guard
tests/ui/          browser specs
tests/http/        request-only specs
reporters/         Markdown summary reporter
scripts/           traceability gate
```

## Test Results
<img width="1041" height="862" alt="image" src="https://github.com/user-attachments/assets/bcae8aa0-4eeb-4c25-b221-aa01a121b97a" />


## Important notes

- **First run needs calibration.** Selectors were derived from the shop's public page text and URL structure
  (the DOM was not inspected). Expect to tune a few locators, mostly `ProductPage.addToCart`, the login fields
  and error message. Use Playwright MCP / `npm run codegen`, then update the page objects.
- This is a staging-style host with test content (events "Tour A E2E", "Testkünstler …"). Content changes will
  affect assertions such as MER-01 (three products).
- Checkout and payment are intentionally **not** automated (`EVT-04`, `AUTH-03` are `[manual]`).
- If third-party noise breaks the guard, set `STRICT_GUARDS=false` or pass `allowIssues` in `meta()`.
