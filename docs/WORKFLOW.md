# Working method: Story → Risk → Criteria → Spec

1. **Story**: write the user story and numbered acceptance criteria in `docs/stories/<area>.md`.
   Format: `- **ID** [p0|p1|p2] [manual]? text`.
2. **Risk**: fill the small risk table (likelihood × impact). The priority of the criterion follows from it.
3. **Explore**: use Playwright MCP (`.mcp.json`) to walk the real shop and confirm locators and wording.
4. **Spec**: one test per criterion, `test('ID title', meta('ID', 'pX'), ...)`.
5. **Gate**: `npm run trace` fails when a criterion has no spec, a spec has no criterion, or priorities differ.

## Prompt for an AI agent with Playwright MCP
> Open the shop from BASE_URL. For acceptance criterion <ID> in docs/stories, explore the flow with the
> Playwright MCP tools, then add or update page-object members in `src/pages` and one spec in `tests/ui`
> using `meta('<ID>', '<prio>')`. Prefer roles, labels and href patterns; add fallback locators through
> `firstVisible()` when markup is unstable. Run `npm run test:headed -- -g <ID>` until green, then `npm run trace`.

## Locator drift
`firstVisible()` records a `locator-drift` annotation whenever a fallback locator was needed.
The run summary lists these so page objects are fixed before the primary locator breaks completely.
