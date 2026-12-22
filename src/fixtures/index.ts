import { test as base, expect } from '@playwright/test';
import { env } from '../config/env';
import { watchPage } from '../core/watcher';
import { CartPage } from '../pages/CartPage';
import { EventsPage } from '../pages/EventsPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { ShellPage } from '../pages/ShellPage';

interface PageObjects {
  shell: ShellPage;
  home: HomePage;
  events: EventsPage;
  product: ProductPage;
  cart: CartPage;
  login: LoginPage;
}

export const test = base.extend<PageObjects>({
  // Override the built-in page: fail the test if the shop throws errors or serves 4xx/5xx assets.
  page: async ({ page }, use, testInfo) => {
    const watcher = watchPage(page);
    await use(page);
    if (watcher.issues.length === 0) return;
    await testInfo.attach('browser-issues', {
      body: JSON.stringify(watcher.issues, null, 2),
      contentType: 'application/json',
    });
      const tolerated = testInfo.annotations.some((a) => a.type === 'allow-issues');

      const ignoredIssues = [/Syntax error, unrecognized expression: #\s*$/];
      const realIssues = watcher.issues.filter(
          (i) => !ignoredIssues.some((re) => re.test(String(i.detail))),
      );

      if (env.strictGuards && !tolerated) expect(realIssues, 'browser issues').toEqual([]);
  },
  shell: async ({ page }, use) => use(new ShellPage(page)),
  home: async ({ page }, use) => use(new HomePage(page)),
  events: async ({ page }, use) => use(new EventsPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
  cart: async ({ page }, use) => use(new CartPage(page)),
  login: async ({ page }, use) => use(new LoginPage(page)),
});

export { expect };
