# Conventions
- Page objects in `src/pages`, no selectors in specs. Specs import `test`/`expect` from `src/fixtures`.
- Every test: `test('ID title', meta('ID', 'p0|p1|p2'), ...)` and the ID must exist in `docs/stories`.
- No `waitForTimeout`; rely on web-first assertions.
- Never automate real payments. Checkout stays `[manual]` until a payment sandbox exists.
- Run `npm run typecheck && npm run lint && npm run trace` before committing.
