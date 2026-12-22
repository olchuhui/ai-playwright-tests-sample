# Events

**As a** fan **I want** to see events and their prices **so that** I can choose what to buy.

## Acceptance criteria
- **EVT-01** [p0] Every event card on the home page shows a "from" price greater than 0.
- **EVT-02** [p0] The full events list is populated.
- **EVT-03** [p0] Clicking an event card opens its event page.
- **EVT-04** [p0] [manual] Seat selection and checkout with real payment (needs payment sandbox).

## Risks
| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Event with price 0 or missing price | M | H | p0 |
| Event page 404 after content change | M | H | p0 |
