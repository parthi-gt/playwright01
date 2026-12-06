import { Page, Locator, expect } from '@playwright/test';

export class DatepickerPage {

// Define properties
  private readonly page: Page;
  private readonly calendarInputField: Locator;
  private readonly calendarViewMode: Locator;
  private readonly nextMonthButton: Locator;
  private readonly currentMonthDays: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.calendarInputField = this.page.getByPlaceholder('Form Picker');
    this.calendarViewMode = this.page.locator('nb-calendar-view-mode');
    this.nextMonthButton = this.page.locator('.next-month');
    this.currentMonthDays = this.page.locator('.day-cell:not(.bounding-month)');
  }

  // Composite method: pick a date N days from today and return the expected text
  async selectDateFromToday(numberOfDaysFromToday: number): Promise<string> {
    await this.calendarInputField.click();

    const date = new Date();
    date.setDate(date.getDate() + numberOfDaysFromToday);
    const expectedDay = date.getDate().toString();
    const expectedMonth = date.toLocaleString('En-US', { month: 'short' });
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' });
    const expectedYear = date.getFullYear();
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`;

    let currentMonthAndYear = await this.calendarViewMode.textContent();
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`;
    while (!currentMonthAndYear?.includes(expectedMonthAndYear)) {
      await this.nextMonthButton.click();
      currentMonthAndYear = await this.calendarViewMode.textContent();
    }

    await this.currentMonthDays.getByText(expectedDay, { exact: true }).click();
    return expectedDate;
  }

  // Verification methods
  async verifySelectedDate(expectedDate: string) {
    await expect(this.calendarInputField).toHaveValue(expectedDate);
  }
}
