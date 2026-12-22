import { Locator, Page } from '@playwright/test';

/** Everything shared by all pages: header, footer, cookie banner, language switch. */
export class ShellPage {
  constructor(public readonly page: Page) {}

  async goto(path = '/index.php'): Promise<void> {
    await this.page.goto(path);
    await this.dismissCookies();
  }

  async dismissCookies(): Promise<void> {
    const necessaryOnly = this.page.getByText(/set necessary cookies only|nur notwendige cookies/i).first();
    try {
      await necessaryOnly.waitFor({ state: 'visible', timeout: 4_000 });
      await necessaryOnly.click();
      await necessaryOnly.waitFor({ state: 'hidden' });
    } catch {
      /* banner not shown (already accepted or different build) */
    }
  }

  // ---- header ----
  get eventsNav(): Locator { return this.page.locator('a[href*="/events/list"]').first(); }
  get vouchersNav(): Locator { return this.page.locator('a[href*="vouchertype"]').first(); }
  get cartLink(): Locator { return this.page.locator('a[href*="view=cart"]').first(); }
  get loginLink(): Locator { return this.page.locator('a[href*="view=login"]').first(); }
  get logoutLink(): Locator { return this.page.getByRole('link', { name: /log ?out|abmelden/i }); }
  get germanSwitch(): Locator { return this.page.locator('a[href*="language=de"]').first(); }

  // ---- footer ----
  footerLink(hrefPart: string): Locator {
    return this.page.locator(`footer a[href*="${hrefPart}"], a[href*="${hrefPart}"]`).last();
  }
}
