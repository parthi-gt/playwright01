import { Page, Locator, Response } from '@playwright/test';

export class AdminUsersPage {
  readonly page: Page;
  readonly adminMenuLink: Locator;
  readonly addButton: Locator;
  readonly searchUsernameInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.adminMenuLink = page.getByRole('link', { name: 'Admin' });
    this.addButton = page.getByRole('button', { name: ' Add' });
    this.searchUsernameInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.locator('label', { hasText: /^Username$/ }) })
      .locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async openAdminMenu(): Promise<void> {
    await this.adminMenuLink.click();
  }

  async clickAdd(): Promise<void> {
    await this.addButton.click();
  }

  /** Searches by username and returns the real GET response the UI fires. */
  async searchUser(username: string): Promise<Response> {
    await this.searchUsernameInput.fill(username);

    const [response] = await Promise.all([
      this.page.waitForResponse(
        (resp) =>
          resp.url().includes('/api/v2/admin/users') &&
          resp.url().includes(`username=${encodeURIComponent(username)}`) &&
          resp.request().method() === 'GET',
      ),
      this.searchButton.click(),
    ]);
    return response;
  }

  userInTable(username: string): Locator {
    return this.page.getByText(username);
  }
}
