import { Page, Locator, expect } from '@playwright/test';

export class SmartTablePage {

// Define properties
  private readonly page: Page;
  private readonly tableBody: Locator;
  private readonly ageFilter: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.tableBody = this.page.locator('tbody');
    this.ageFilter = this.page.getByPlaceholder('Age');
  }

  // Row locators
  rowByText(text: string): Locator {
    return this.page.locator('tr', { hasText: text });
  }

  rowByEmail(email: string): Locator {
    return this.page.getByRole('row', { name: email });
  }

  rowById(id: string): Locator {
    return this.page.getByRole('row').filter({ has: this.page.getByRole('cell').nth(1).getByText(id) });
  }

  // Dialog / delete methods
  async deleteRowAndAcceptDialog(text: string, expectedMessage: string) {
    this.page.once('dialog', dialog => {
      expect(dialog.message()).toEqual(expectedMessage);
      dialog.accept();
    });
    await this.rowByText(text).locator('.nb-trash').click();
  }

  async verifyRowNotVisible(text: string) {
    await expect(this.rowByText(text)).not.toBeVisible();
  }

  // Edit methods
  async editAgeByEmail(email: string, age: string) {
    const row = this.rowByEmail(email);
    await row.locator('.nb-edit').click();
    await row.getByPlaceholder('Age').fill(age);
    await row.locator('.nb-checkmark').click();
  }

  async verifyAgeByEmail(email: string, age: string) {
    await expect(this.rowByEmail(email).locator('td').last()).toHaveText(age);
  }

  async editEmailById(id: string, email: string) {
    await this.rowById(id).locator('.nb-edit').click();
    await this.tableBody.getByPlaceholder('E-mail').fill(email);
    await this.tableBody.locator('.nb-checkmark').click();
  }

  async verifyEmailById(id: string, email: string) {
    await expect(this.rowById(id).locator('td').nth(5)).toHaveText(email);
  }

  // Filter methods
  async filterByAge(age: string) {
    await this.ageFilter.fill(age);
  }

  async verifyNoDataFound() {
    await expect(this.tableBody).toContainText('No data found');
  }

  async verifyAllRowsHaveAge(age: string) {
    await expect(this.page.locator('tbody tr').first().locator('td').last()).toHaveText(age);
    for (const row of await this.page.locator('tbody tr').all()) {
      await expect(row.locator('td').last()).toHaveText(age);
    }
  }
}
