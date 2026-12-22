import { Locator } from '@playwright/test';
import { ShellPage } from './ShellPage';

export class HomePage extends ShellPage {
  async open(): Promise<void> { await this.goto('/index.php'); }

  get heading(): Locator { return this.page.getByRole('heading', { level: 1 }); }
  /** Cards of the "Current events" block. Their accessible name contains "Tickets from <price>". */
  get eventCards(): Locator { return this.page.getByRole('link', { name: /tickets (from|ab) /i }); }
  /** Merchandise cards (the "Produkte" menu entries have no price in their name). */
  get productCards(): Locator { return this.page.getByRole('link', { name: /original price/i }); }
  get newsletterEmail(): Locator { return this.page.getByPlaceholder(/e-?mail/i).first(); }
}
