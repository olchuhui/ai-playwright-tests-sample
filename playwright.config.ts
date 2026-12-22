import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results/artifacts',
  fullyParallel: true,
  forbidOnly: env.ci,
  retries: env.ci ? 1 : 0,
  workers: env.ci ? 3 : undefined,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'reports/html' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['./reporters/summary-reporter.ts'],
  ],
  use: {
    baseURL: env.baseUrl,
    locale: 'en-GB',
    timezoneId: 'Europe/Berlin',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },
  projects: [
    { name: 'ui', testDir: './tests/ui', use: { ...devices['Desktop Chrome'] } },
    // Mobile only runs the business-critical (@p0) subset.
    { name: 'mobile', testDir: './tests/ui', grep: /@p0/, use: { ...devices['Pixel 7'] } },
    // Protocol-level checks, no browser.
    { name: 'http', testDir: './tests/http' },
  ],
});
