import { Page, Locator, expect } from '@playwright/test';

export class IotDashboardPage {

// Define properties
  private readonly page: Page;
  private readonly tempGauge: Locator;
  private readonly tempBox: Locator;

// Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.tempGauge = this.page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle');
    this.tempBox = this.page.locator('[tabtitle="Temperature"] ngx-temperature-dragger');
  }

  // Slider via DOM attribute change
  async setTemperatureGaugeByAttribute(cx: string, cy: string) {
    await this.tempGauge.evaluate((element, coords) => {
      element.setAttribute('cx', coords.cx);
      element.setAttribute('cy', coords.cy);
    }, { cx, cy });
    await this.tempGauge.click();
  }

  // Slider via mouse drag
  async dragTemperatureGauge(offsetX: number, offsetY: number) {
    await this.tempBox.scrollIntoViewIfNeeded();
    const box: any = await this.tempBox.boundingBox();
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await this.page.mouse.move(x, y);
    await this.page.mouse.down();
    await this.page.mouse.move(x + offsetX, y);
    await this.page.mouse.move(x + offsetX, y + offsetY);
    await this.page.mouse.up();
  }

  // Verification methods
  async verifyTemperatureContains(value: string) {
    await expect(this.tempBox).toContainText(value);
  }
}
