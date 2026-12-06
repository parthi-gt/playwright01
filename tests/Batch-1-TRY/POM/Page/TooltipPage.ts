import { Page, Locator, expect } from '@playwright/test';

export class TooltipPage {

// Define properties
  private readonly page: Page;
  private readonly tooltip: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.tooltip = this.page.getByRole('tooltip');
  }

  // Action methods
  async hoverButton(buttonName: string) {
    await this.page.getByRole('button', { name: buttonName }).hover();
  }

  // Verification methods
  async verifyTooltipText(expected: string) {
    await expect(this.tooltip).toHaveText(expected);
  }
}
