import { Page } from '@playwright/test';

export class NavigationPage {

// Define properties
  private readonly page: Page;

// Initialize page context
  constructor(page: Page) {
    this.page = page;
  }

  // Open the app
  async openApp() {
    await this.page.goto('https://playground.bondaracademy.com');
  }

  // Reusable helper: click a menu group, then a sub-menu item
  private async selectMenuItem(groupTitle: string, itemTitle: string) {
    await this.page.getByText(groupTitle).click();
    await this.page.getByText(itemTitle).click();
  }

  // Navigation methods
  async formLayoutsPage() {
    await this.selectMenuItem('Forms', 'Form Layouts');
  }

  async datepickerPage() {
    await this.selectMenuItem('Forms', 'Datepicker');
  }

  async toastrPage() {
    await this.selectMenuItem('Modal & Overlays', 'Toastr');
  }

  async tooltipPage() {
    await this.selectMenuItem('Modal & Overlays', 'Tooltip');
  }

  async dialogPage() {
    await this.selectMenuItem('Modal & Overlays', 'Dialog');
  }

  async smartTablePage() {
    await this.selectMenuItem('Tables & Data', 'Smart Table');
  }

  async dragDropPage() {
    await this.selectMenuItem('Extra Components', 'Drag & Drop');
  }
}
