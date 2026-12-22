import { Locator } from '@playwright/test';
import { firstVisible } from '../core/resilient';
import { ShellPage } from './ShellPage';

export class LoginPage extends ShellPage {
  async open(): Promise<void> { await this.goto('/index.php?view=login'); }

  emailField(): Promise<Locator> {
    return firstVisible('login-email', [
      this.page.getByLabel(/e-?mail|user/i),
      this.page.locator('input[type="email"]'),
      this.page.locator('input[name*="mail" i], input[name*="user" i]'),
    ]);
  }

  passwordField(): Promise<Locator> {
    return firstVisible('login-password', [
      this.page.getByLabel(/password|passwort/i),
      this.page.locator('input[type="password"]'),
    ]);
  }

  submitButton(): Promise<Locator> {
    return firstVisible('login-submit', [
      this.page.getByRole('button', { name: /^(log ?in|anmelden|abschicken|sign in)$/i }),
      this.page.locator('form button[type="submit"], form input[type="submit"]'),
    ]);
  }

  errorMessage(): Promise<Locator> {
    return firstVisible('login-error', [
      this.page.getByRole('alert'),
      this.page.locator('.alert, .error, .message, .notification'),
      this.page.getByText(/invalid|incorrect|wrong|not (found|correct)|falsch|ungültig|fehler/i),
    ]);
  }

  async submit(email: string, password: string): Promise<void> {
    await (await this.emailField()).fill(email);
    await (await this.passwordField()).fill(password);
    await (await this.submitButton()).click();
  }
}
