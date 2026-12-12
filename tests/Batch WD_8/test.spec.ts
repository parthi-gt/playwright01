import { Page, Locator } from '@playwright/test';

export class UsingTheGridPage {
  private readonly card: Locator;

  constructor(private readonly page: Page) {
    // "Using the Grid" பெட்டிக்குள்ள மட்டும் தேடும்
    this.card = page.locator('nb-card', { hasText: 'Using the Grid' });
  }

  async open() {
    await this.page.goto('https://playground.bondaracademy.com/pages/forms/layouts');
  }

  async fillEmail(email: string) {
    await this.card.getByRole('textbox', { name: 'Email' }).fill(email);
  }

  async fillPassword(password: string) {
    await this.card.getByRole('textbox', { name: 'Password' }).fill(password);
  }

  async selectOption(option: 'Option 1' | 'Option 2') {
    await this.card.getByRole('radio', { name: option }).check({ force: true });
  }

  async signIn() {
    await this.card.getByRole('button', { name: 'Sign in' }).click();
  }
}



import { test } from '@playwright/test';
import { UsingTheGridPage } from './UsingTheGridPage';

test('fill the Using the Grid form', async ({ page }) => {
  const grid = new UsingTheGridPage(page);

  await grid.open();
  await grid.fillEmail('test@test.com');
  await grid.fillPassword('Welcome1');
  await grid.selectOption('Option 2');
  await grid.signIn();
});