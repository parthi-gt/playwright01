import { Page, Locator, expect } from '@playwright/test';

export class ToastrPage {

// Define properties
  private readonly page: Page;
  private readonly allCheckboxes: Locator;
  private readonly toastTypeSelect: Locator;
  private readonly positionDropdown: Locator;
  private readonly dropdownOptions: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.allCheckboxes = this.page.getByRole('checkbox');
    this.toastTypeSelect = this.page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox');
    this.positionDropdown = this.page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select');
    this.dropdownOptions = this.page.locator('nb-option');
  }

  // Checkbox methods
  async uncheckCheckbox(name: string) {
    await this.page.getByRole('checkbox', { name }).uncheck({ force: true });
  }

  async checkAllCheckboxesAndVerify() {
    for (const box of await this.allCheckboxes.all()) {
      await box.check({ force: true });
      await expect(box).toBeChecked();
    }
  }

  // Normal <select> dropdown
  async selectToastType(value: string) {
    await this.toastTypeSelect.selectOption(value);
  }

  async verifyToastType(value: string) {
    await expect(this.toastTypeSelect).toHaveValue(value);
  }

  // Custom nb-select dropdown
  async openPositionDropdown() {
    await this.positionDropdown.click();
  }

  async selectPosition(position: string) {
    await this.openPositionDropdown();
    await this.dropdownOptions.filter({ hasText: position }).click();
  }

  async verifyPosition(position: string) {
    await expect(this.positionDropdown).toHaveText(position);
  }

  async getAllPositionOptions(): Promise<string[]> {
    return await this.dropdownOptions.allTextContents();
  }

  // Composite method: select every option one by one and verify it
  async selectEachPositionAndVerify() {
    await this.openPositionDropdown();
    const allListValues = await this.getAllPositionOptions();
    for (const listValue of allListValues) {
      await this.dropdownOptions.filter({ hasText: listValue }).click();
      await this.verifyPosition(listValue);
      await this.openPositionDropdown();
    }
  }
}
