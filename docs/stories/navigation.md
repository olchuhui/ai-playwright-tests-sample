# Navigation & layout

**As a** visitor **I want** to move around the shop quickly on any device **so that** I can find tickets.

## Acceptance criteria
- **NAV-01** [p0] The home page renders with a title, a main heading and at least one current event.
- **NAV-02** [p0] Header links reach All events, Vouchers, Login and Cart.
- **NAV-03** [p1] Terms, privacy policy and imprint open from the footer.
- **NAV-04** [p2] The DE switch changes the page language.
- **RESP-01** [p0] Home, events, login and cart never scroll horizontally.

## Risks
| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Broken header link hides the cart or login | M | H | p0 |
| Layout overflow on phones loses mobile buyers | M | H | p0 |
| Missing legal page (compliance) | L | M | p1 |
| Language switch broken | L | L | p2 |

## Known gaps
- Search box behaviour is not yet specified.
