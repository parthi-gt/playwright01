import { Page, Locator, expect } from '@playwright/test';

export class FormLayoutsPage {

// Define properties
  private readonly page: Page;
  private readonly usingTheGridForm: Locator;
  private readonly usingTheGridEmailInput: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.usingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' });
    this.usingTheGridEmailInput = this.usingTheGridForm.getByRole('textbox', { name: 'Email' });
  }

  // Input methods
  async fillGridEmail(email: string) {
    await this.usingTheGridEmailInput.fill(email);
  }

  async clearGridEmail() {
    await this.usingTheGridEmailInput.clear();
  }

  async typeGridEmailSlowly(email: string, delay = 500) {
    await this.usingTheGridEmailInput.pressSequentially(email, { delay });
  }

  async selectGridRadio(optionName: string) {
    await this.usingTheGridForm.getByRole('radio', { name: optionName }).check({ force: true });
  }

  // Helper methods
  async getGridEmailValue(): Promise<string> {
    return await this.usingTheGridEmailInput.inputValue();
  }

  // Verification methods
  async verifyGridEmailValue(expected: string | RegExp) {
    await expect(this.usingTheGridEmailInput).toHaveValue(expected);
  }

  async verifyGridRadioChecked(optionName: string) {
    await expect(this.usingTheGridForm.getByRole('radio', { name: optionName })).toBeChecked();
  }

  async verifyGridRadioNotChecked(optionName: string) {
    await expect(this.usingTheGridForm.getByRole('radio', { name: optionName })).not.toBeChecked();
  }
}
