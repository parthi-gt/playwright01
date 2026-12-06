import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { Given } = createBdd(test);

Given('I open the playground app', async ({ pm }) => {
  await pm.navigateTo().openApp();
});

Given('I navigate to the {string} page', async ({ pm }, pageName: string) => {
  const navigateTo = pm.navigateTo();
  switch (pageName) {
    case 'Form Layouts': await navigateTo.formLayoutsPage(); break;
    case 'Datepicker': await navigateTo.datepickerPage(); break;
    case 'Toastr': await navigateTo.toastrPage(); break;
    case 'Tooltip': await navigateTo.tooltipPage(); break;
    case 'Dialog': await navigateTo.dialogPage(); break;
    case 'Smart Table': await navigateTo.smartTablePage(); break;
    case 'Drag & Drop': await navigateTo.dragDropPage(); break;
    default: throw new Error(`Unknown page: ${pageName}`);
  }
});
