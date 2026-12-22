# Account

**As a** customer **I want** to log in safely **so that** I can see my orders.

## Acceptance criteria
- **AUTH-01** [p0] The login page offers email, password and a submit button.
- **AUTH-02** [p0] Unknown credentials are rejected with a visible message and no session is created.
- **AUTH-03** [p1] [manual] Successful login and order history (needs a dedicated test account).

## Risks
| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Invalid credentials accepted | L | H | p0 |
| No error feedback on failure | M | M | p0 |
