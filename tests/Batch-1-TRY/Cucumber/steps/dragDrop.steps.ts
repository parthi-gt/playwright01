import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When } = createBdd(test);

When('I drag {string} to the drop list', async ({ pm }, taskName: string) => {
  await pm.onDragDropPage().dragTaskToDropList(taskName);
});

When('I drag {string} to the drop list with the mouse', async ({ pm }, taskName: string) => {
  await pm.onDragDropPage().dragTaskToDropListWithMouse(taskName);
});
