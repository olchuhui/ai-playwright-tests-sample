import { test, expect } from '../../src/fixtures';
import { meta } from '../../src/core/meta';

test.describe('Account', () => {
  test('AUTH-01 login page offers email, password and submit', meta('AUTH-01', 'p0'), async ({ login }) => {
    await login.open();
    await expect(await login.emailField()).toBeVisible();
    await expect(await login.passwordField()).toBeVisible();
    await expect(await login.submitButton()).toBeEnabled();
  });

  test('AUTH-02 unknown credentials are rejected', meta('AUTH-02', 'p0', { allowIssues: true }), async ({ login }) => {
    await login.open();
    await login.submit(`qa+${Date.now()}@example.invalid`, 'Not-A-Real-Passw0rd!');
    await expect(await login.errorMessage()).toBeVisible();
    await expect(login.logoutLink).toHaveCount(0);
  });
});
