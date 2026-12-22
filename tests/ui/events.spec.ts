import { test, expect } from '../../src/fixtures';
import { meta } from '../../src/core/meta';
import { allEuro } from '../../src/utils/money';

test.describe('Events', () => {
  test('EVT-01 every home event card shows a positive "from" price', meta('EVT-01', 'p0'), async ({ home }) => {
    await home.open();
    const cards = await home.eventCards.all();
    expect(cards.length).toBeGreaterThan(0);

    for (const card of cards) {
      const label = (await card.innerText()).replace(/\s+/g, ' ');
      const [price] = allEuro(label);
      expect(price, `price in "${label}"`).toBeGreaterThan(0);
    }
  });

  test('EVT-02 opening an event card lands on an event page', meta('EVT-02', 'p0'), async ({ home, page }) => {
    await home.open();
    await home.eventCards.first().click();
    await expect(page).toHaveURL(/-tickets.*\.html/);
    await expect(page.getByRole('heading').first()).toBeVisible();
    await expect(page.getByText(/404|not found|seite nicht gefunden/i)).toHaveCount(0);
  });
});
