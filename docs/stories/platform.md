# Platform health

**As an** operator **I want** early warning when pages or links break **so that** customers never hit dead ends.

## Acceptance criteria
- **HTTP-01** [p0] Key routes answer 200 with HTML.
- **HTTP-02** [p1] Internal links found on the home page do not return 4xx/5xx.
- **HTTP-03** [p2] The home page exposes title, meta description and canonical URL.

## Risks
| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Deployment breaks a core route | M | H | p0 |
| Dead links after CMS edits | M | M | p1 |
