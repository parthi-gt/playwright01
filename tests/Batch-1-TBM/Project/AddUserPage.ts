import { Page, Locator, Response } from '@playwright/test';

export class AddUserPage {
  readonly page: Page;
  readonly employeeNameInput: Locator;
  readonly suggestionOptions: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.employeeNameInput = page.getByPlaceholder('Type for hints...');
    // Real suggestions only (ignores the temporary "Searching...." item)
    this.suggestionOptions = page
      .locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option')
      .filter({ hasNotText: 'Searching' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  // Finds the form group by its label text, so we don't rely on textbox index
  private group(label: string): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.locator('label', { hasText: new RegExp(`^${label}$`) }) });
  }

  private async selectDropdownOption(label: string, option: string): Promise<void> {
    await this.group(label).locator('.oxd-select-text').click();
    await this.page.locator('.oxd-select-option').filter({ hasText: option }).first().click();
  }

  async selectUserRole(role: string): Promise<void> {
    await this.selectDropdownOption('User Role', role);
  }

  async selectStatus(status: string): Promise<void> {
    await this.selectDropdownOption('Status', status);
  }

  async selectEmployee(searchText: string): Promise<void> {
    // Type slowly enough to trigger the autocomplete request
    await this.employeeNameInput.click();
    await this.employeeNameInput.pressSequentially(searchText, { delay: 100 });

    // Wait until the real suggestions appear, then pick the first one
    const firstOption = this.suggestionOptions.first();
    await firstOption.waitFor({ state: 'visible' });
    await firstOption.click();
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.group('Username').locator('input').fill(username);
    await this.group('Password').locator('input').fill(password);
    await this.group('Confirm Password').locator('input').fill(password);
  }

  /** Clicks Save and returns the real POST response the UI fires. */
  async save(): Promise<Response> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (resp) =>
          resp.url().includes('/api/v2/admin/users') && resp.request().method() === 'POST',
      ),
      this.saveButton.click(),
    ]);
    return response;
  }
}
