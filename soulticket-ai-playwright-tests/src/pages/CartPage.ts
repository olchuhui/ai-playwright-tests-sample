import { Locator } from '@playwright/test';
import { ShellPage } from './ShellPage';

export class CartPage extends ShellPage {
  async open(): Promise<void> { await this.goto('/index.php?view=cart'); }

  lineItem(name: RegExp): Locator { return this.page.getByText(name).first(); }
}
