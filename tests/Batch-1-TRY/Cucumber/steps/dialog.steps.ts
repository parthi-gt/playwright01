import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When } = createBdd(test);

When('I open the dialog with esc close inside the iframe', async ({ pm }) => {
  await pm.onDialogPage().openDialogWithEscCloseInFrame();
});
