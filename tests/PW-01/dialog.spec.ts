import { test, expect, Page, Locator } from "@playwright/test";

/*
=====================================================================
  PAGE ANALYSIS : https://playground.bondaracademy.com/pages/modal-overlays/dialog
=====================================================================
  Angular + Nebular UI app. Every dialog opens inside <nb-dialog-container>,
  inside a CDK overlay with a backdrop (.cdk-overlay-backdrop).
  These are HTML dialogs, NOT native browser alerts, so page.on('dialog')
  does not catch them. You find them with normal locators.

  Cards on the page:
  1. "Open Dialog"                 -> Open Dialog with component / with template
  2. "Open Dialog With Delay"      -> Open with delay 3 seconds / 10 seconds
  3. "Open Without Backdrop Click" -> Open Dialog with backdrop click / Open without backdrop click
  4. "iFrame Dialog" (iframe)      -> Open Dialog with esc close / without esc close
                                      iframe: data-cy="esc-close-iframe"
  5. "Random dialog"               -> Enter Name -> reminder (OK) -> name prompt
                                      (input placeholder "Name", Cancel / Submit)
                                      -> submitted name shows under "Names:"
=====================================================================
*/

const URL = "https://playground.bondaracademy.com/pages/modal-overlays/dialog";

// ---------- Helpers ----------
const dialog = (page: Page): Locator => page.locator("nb-dialog-container");
const card = (page: Page, header: string): Locator =>
  page.locator("nb-card", { has: page.locator("nb-card-header", { hasText: header }) });

/** Clicks the dark backdrop in the top-left corner, outside the dialog. */
async function clickOutsideDialog(page: Page) {
  await page.locator(".cdk-overlay-backdrop").click({ position: { x: 10, y: 10 }, force: true });
}

/** Enter Name -> (reminder shows only the FIRST time) -> fill -> Submit/Cancel */
async function enterName(page: Page, name: string, action: "Submit" | "Cancel" = "Submit") {
  await page.getByRole("button", { name: "Enter Name" }).click();
  const okBtn = dialog(page).getByRole("button", { name: "OK" });
  const nameInput = dialog(page).getByPlaceholder("Name");
  await expect(okBtn.or(nameInput)).toBeVisible(); // wait for whichever appears
  if (await okBtn.isVisible()) await okBtn.click();
  await nameInput.fill(name);
  await dialog(page).getByRole("button", { name: action }).click();
  await expect(dialog(page)).toHaveCount(0);
}

test.describe("Dialog page - Modal & Overlays", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
    await expect(page.locator("nb-card-header", { hasText: "Open Dialog" }).first()).toBeVisible();
  });

  // ================================================================
  // TOPIC 1 : Page verification (title, card headers)
  // ================================================================
  test("1. Verify all dialog cards are displayed", async ({ page }) => {
    const headers = page.locator("nb-card-header");
    await expect(headers).toContainText([
      "Open Dialog",
      "Open Dialog With Delay",
      "Open Without Backdrop Click",
      "Random dialog",
    ]);
    // The iframe card sits inside a separate frame
    await expect(page.frameLocator('[data-cy="esc-close-iframe"]').getByText("iFrame Dialog")).toBeVisible();
  });

  // ================================================================
  // TOPIC 2 : Open a dialog with a component, then close it
  // ================================================================
  test("2. Open Dialog with component", async ({ page }) => {
    await page.getByRole("button", { name: "Open Dialog with component" }).click();

    await expect(dialog(page)).toBeVisible();
    await expect(dialog(page).locator("nb-card-header")).toHaveText(
      "This is a title passed to the dialog component"
    );
    await expect(dialog(page).locator("nb-card-body")).toContainText("Lorem ipsum");

    await dialog(page).getByRole("button", { name: "Dismiss Dialog" }).click();
    await expect(dialog(page)).toHaveCount(0);
  });

  // ================================================================
  // TOPIC 3 : Open a dialog with a template
  // ================================================================
  test("3. Open Dialog with template", async ({ page }) => {
    await page.getByRole("button", { name: "Open Dialog with template" }).click();

    await expect(dialog(page).locator("nb-card-header")).toHaveText("Friendly reminder");
    await expect(dialog(page).locator("nb-card-body")).toHaveText(
      "this is some additional data passed to dialog"
    );

    await dialog(page).getByRole("button", { name: "OK" }).click();
    await expect(dialog(page)).toBeHidden();
  });

  // ================================================================
  // TOPIC 4 : Dialogs that open after a delay (waits and timeouts)
  // ================================================================
  test("4a. Open with delay 3 seconds - auto-wait", async ({ page }) => {
    await page.getByRole("button", { name: "Open with delay 3 seconds" }).click();

    // Not shown at once...
    await expect(dialog(page)).toHaveCount(0);
    // ...shown within the default 5s expect timeout
    await expect(dialog(page)).toBeVisible();
  });

  test("4b. Open with delay 10 seconds - custom timeout", async ({ page }) => {
    test.setTimeout(45_000);
    await page.getByRole("button", { name: "Open with delay 10 seconds" }).click();

    // The default 5s is too short, so give this assertion its own timeout
    await expect(dialog(page)).toBeVisible({ timeout: 15_000 });
  });

  // ================================================================
  // TOPIC 5 : Backdrop click (click outside the dialog)
  // ================================================================
  test("5a. Dialog WITH backdrop click closes when clicking outside", async ({ page }) => {
    await page.getByRole("button", { name: "Open Dialog with backdrop click" }).click();
    await expect(dialog(page)).toBeVisible();

    await clickOutsideDialog(page);
    await expect(dialog(page)).toHaveCount(0);
  });

  test("5b. Dialog WITHOUT backdrop click stays open when clicking outside", async ({ page }) => {
    await page.getByRole("button", { name: "Open without backdrop click" }).click();
    await expect(dialog(page)).toBeVisible();

    await clickOutsideDialog(page);
    await expect(dialog(page)).toBeVisible(); // still open
  });

  // ================================================================
  // TOPIC 6 : Dialogs inside an iframe + Escape key
  // ================================================================
  test("6a. iFrame - Open Dialog with esc close (Escape closes it)", async ({ page }) => {
    const frame = page.frameLocator('[data-cy="esc-close-iframe"]');
    await frame.getByRole("button", { name: "Open Dialog with esc close" }).click();

    // The button is inside the iframe, but the dialog opens on the MAIN page
    await expect(dialog(page)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog(page)).toHaveCount(0);
  });

  test("6b. iFrame - Open Dialog without esc close (Escape is ignored)", async ({ page }) => {
    const frame = page.frameLocator('[data-cy="esc-close-iframe"]');
    await frame.getByRole("button", { name: "Open Dialog without esc close" }).click();
    await expect(dialog(page)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog(page)).toBeVisible(); // still open
  });

  // ================================================================
  // TOPIC 7 : Dialog with a form - Enter Name, Submit, verify result
  // ================================================================
  test("7a. Random dialog - submit a name", async ({ page }) => {
    await page.getByRole("button", { name: "Enter Name" }).click();

    // Step 1: reminder dialog - the site shows it only sometimes, so close it if it appears
    const okBtn = dialog(page).getByRole("button", { name: "OK" });
    const nameInput = dialog(page).getByPlaceholder("Name");
    await expect(okBtn.or(nameInput)).toBeVisible();
    if (await okBtn.isVisible()) {
      await expect(dialog(page)).toContainText("Reminder, name should start with capital case!");
      await okBtn.click();
    }

    // Step 2: name prompt dialog
    await expect(dialog(page).locator("nb-card-header")).toHaveText("Enter your name");
    await dialog(page).getByPlaceholder("Name").fill("Parthi");
    await dialog(page).getByRole("button", { name: "Submit" }).click();

    // Step 3: the name appears in the "Random dialog" card
    await expect(dialog(page)).toHaveCount(0);
    await expect(card(page, "Random dialog")).toContainText("Parthi");
  });

  test("7b. Random dialog - Cancel does not add the name", async ({ page }) => {
    await enterName(page, "Cancelled User", "Cancel"); // handles the optional reminder
    await expect(card(page, "Random dialog")).not.toContainText("Cancelled User");
  });

  test("7c. Random dialog - submit several names", async ({ page }) => {
    const names = ["Arun", "Bala", "Chitra"];
    for (const name of names) {
      await enterName(page, name); // reminder appears only for the first name
    }
    for (const name of names) {
      await expect(card(page, "Random dialog")).toContainText(name);
    }
  });
});

// ================================================================
// TOPIC 8 : Native JS dialogs (alert / confirm / prompt) - for reference
// ================================================================
// This page has NO native alerts, so these tests start them with page.evaluate()
// to show how page.on('dialog') works. Use this on sites like
// the-internet.herokuapp.com/javascript_alerts.
test.describe("Native browser dialogs (reference)", () => {
  test("8a. alert - accept", async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
    page.once("dialog", async (d) => {
      expect(d.type()).toBe("alert");
      expect(d.message()).toBe("Hello from alert");
      await d.accept();
    });
    await page.evaluate(() => alert("Hello from alert"));
  });

  test("8b. confirm - dismiss returns false", async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
    page.once("dialog", (d) => d.dismiss());
    const result = await page.evaluate(() => confirm("Are you sure?"));
    expect(result).toBe(false);
  });

  test("8c. prompt - accept with text", async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
    page.once("dialog", (d) => d.accept("Playwright"));
    const result = await page.evaluate(() => prompt("Your name?"));
    expect(result).toBe("Playwright");
  });
});
