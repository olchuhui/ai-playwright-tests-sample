import { test, expect } from '../../src/fixtures';
import { meta } from '../../src/core/meta';
import { allEuro } from '../../src/utils/money';

test.describe('Merchandise', () => {
  test('MER-01 three merchandise products are listed', meta('MER-01', 'p1'), async ({ home }) => {
    await home.open();
    await expect(home.productCards).toHaveCount(3);
  });

  test('MER-02 discounted products show a sale price below the original', meta('MER-02', 'p1'), async ({ home }) => {
    await home.open();
    for (const card of await home.productCards.all()) {
      const label = (await card.innerText()).replace(/\s+/g, ' ');
      const [original, current] = allEuro(label.slice(label.search(/original price/i)));
      expect(original, label).toBeDefined();
      expect(current, label).toBeDefined();
      expect(current!, label).toBeGreaterThan(0);
      expect(current!, label).toBeLessThanOrEqual(original!);
    }
  });

  test('MER-03 product detail page opens with a title', meta('MER-03', 'p1'), async ({ product }) => {
    await product.open('produkt1-merchandise-1.html');
    await expect(product.heading).toContainText(/wlec product box/i);
  });
});
