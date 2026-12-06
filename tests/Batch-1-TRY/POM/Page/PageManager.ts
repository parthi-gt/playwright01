import { Page } from '@playwright/test';
import { NavigationPage } from './NavigationPage';
import { FormLayoutsPage } from './FormLayoutsPage';
import { ToastrPage } from './ToastrPage';
import { TooltipPage } from './TooltipPage';
import { SmartTablePage } from './SmartTablePage';
import { DatepickerPage } from './DatepickerPage';
import { IotDashboardPage } from './IotDashboardPage';
import { DialogPage } from './DialogPage';
import { DragDropPage } from './DragDropPage';

// One object that gives the test access to every page object
export class PageManager {

  private readonly page: Page;
  private readonly navigationPage: NavigationPage;
  private readonly formLayoutsPage: FormLayoutsPage;
  private readonly toastrPage: ToastrPage;
  private readonly tooltipPage: TooltipPage;
  private readonly smartTablePage: SmartTablePage;
  private readonly datepickerPage: DatepickerPage;
  private readonly iotDashboardPage: IotDashboardPage;
  private readonly dialogPage: DialogPage;
  private readonly dragDropPage: DragDropPage;

  constructor(page: Page) {
    this.page = page;
    this.navigationPage = new NavigationPage(page);
    this.formLayoutsPage = new FormLayoutsPage(page);
    this.toastrPage = new ToastrPage(page);
    this.tooltipPage = new TooltipPage(page);
    this.smartTablePage = new SmartTablePage(page);
    this.datepickerPage = new DatepickerPage(page);
    this.iotDashboardPage = new IotDashboardPage(page);
    this.dialogPage = new DialogPage(page);
    this.dragDropPage = new DragDropPage(page);
  }

  navigateTo() { return this.navigationPage; }
  onFormLayoutsPage() { return this.formLayoutsPage; }
  onToastrPage() { return this.toastrPage; }
  onTooltipPage() { return this.tooltipPage; }
  onSmartTablePage() { return this.smartTablePage; }
  onDatepickerPage() { return this.datepickerPage; }
  onIotDashboardPage() { return this.iotDashboardPage; }
  onDialogPage() { return this.dialogPage; }
  onDragDropPage() { return this.dragDropPage; }
}
