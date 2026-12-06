import { Page, Locator } from '@playwright/test';

export class DragDropPage {

// Define properties
  private readonly page: Page;
  private readonly dropList: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.dropList = this.page.locator('#drop-list');
  }

  // Drag using built-in dragTo()
  async dragTaskToDropList(taskName: string) {
    await this.page.getByText(taskName).dragTo(this.dropList);
  }

  // Drag using manual mouse actions
  async dragTaskToDropListWithMouse(taskName: string) {
    await this.page.getByText(taskName).hover();
    await this.page.mouse.down();
    await this.dropList.hover();
    await this.page.mouse.up();
  }
}
