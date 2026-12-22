import { test, expect } from '../../src/fixtures';
import { meta } from '../../src/core/meta';

test.describe('Navigation & shell', () => {
  test('NAV-01 home page renders with heading and event section', meta('NAV-01', 'p0'), async ({ home, page }) => {
    await home.open();
    await expect(page).toHaveTitle(/tickets/i);
    await expect(home.heading).toBeVisible();
    await expect(home.eventCards.first()).toBeVisible();
  });

  test('NAV-02 header links reach events', meta('NAV-02', 'p0'), async ({ home, page }) => {
    await home.open();

    await test.step('All events', async () => {
      await home.eventsNav.click();
      await expect(page).toHaveURL(/\/events\/list/);
    });
  });

  test('NAV-03 legal pages are reachable from the footer', meta('NAV-03', 'p1'), async ({ home, page }) => {
    for (const hrefPart of ['view=content&id=2', 'view=content&id=3', 'view=content&id=4']) {
      await test.step(`footer link ${hrefPart}`, async () => {
        await home.open();
        await home.footerLink(hrefPart).click();
        await expect(page).toHaveURL(new RegExp(hrefPart.replace('?', '\\?')));
        await expect(page.getByRole('heading').first()).toBeVisible();
      });
    }
  });

  test('NAV-04 switching to German changes the page language', meta('NAV-04', 'p2'), async ({ home, page }) => {
    await home.open();
    const heading = await home.heading.innerText();
    await home.germanSwitch.click();
    await expect(page).toHaveURL(/language=de/);
    await expect(home.heading).not.toHaveText(heading);
  });
});
