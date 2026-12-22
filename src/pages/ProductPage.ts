import { Locator } from '@playwright/test';
import { firstVisible } from '../core/resilient';
import { ShellPage } from './ShellPage';

export class ProductPage extends ShellPage {
  async open(slug: string): Promise<void> { await this.goto(`/${slug}`); }

  get heading(): Locator { return this.page.getByRole('heading', { level: 1 }); }

  async addToCart(): Promise<void> {
    const button = await firstVisible('add-to-cart', [
      this.page.getByRole('button', { name: /add to (cart|basket)|in den warenkorb/i }),
      this.page.locator('button[type="submit"]').filter({ hasText: /cart|warenkorb/i }),
      this.page.getByRole('link', { name: /add to (cart|basket)|in den warenkorb/i }),
    ]);
    await button.click();
  }
}
