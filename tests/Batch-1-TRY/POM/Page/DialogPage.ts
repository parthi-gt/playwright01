import { Page, FrameLocator } from '@playwright/test';

export class DialogPage {

// Define properties
  private readonly page: Page;
  private readonly escCloseFrame: FrameLocator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.escCloseFrame = this.page.frameLocator('[data-cy="esc-close-iframe"]');
  }

  // iFrame methods
  async openDialogWithEscCloseInFrame() {
    await this.escCloseFrame.getByRole('button', { name: 'Open Dialog with esc close' }).click();
  }
}
