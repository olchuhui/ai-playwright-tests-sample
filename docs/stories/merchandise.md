# Merchandise

**As a** fan **I want** to buy merchandise **so that** I can get products along with tickets.

## Acceptance criteria
- **MER-01** [p1] Three merchandise products are listed on the home page.
- **MER-02** [p1] A discounted product shows a sale price above 0 and not above its original price.
- **MER-03** [p1] A product detail page opens with the product title.
- **MER-04** [p0] A product without size options can be added to the cart and appears there.

## Risks
| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Sale price higher than original price | L | H | p1 |
| Add-to-cart silently fails | M | H | p0 |

## Known gaps
- Products with size variants (1.10.7, 1.10.8) need a size-selection case.
