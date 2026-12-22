import { Locator } from '@playwright/test';
import { ShellPage } from './ShellPage';

export class EventsPage extends ShellPage {
  async open(): Promise<void> { await this.goto('/events/list'); }

  get eventLinks(): Locator { return this.page.locator('a[href*="-tickets"][href*=".html"]'); }
  get heading(): Locator { return this.page.getByRole('heading').first(); }
}
