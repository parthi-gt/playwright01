import { test, expect } from "@playwright/test";

/*
=====================================================================
  SHADOW DOM in Playwright
=====================================================================
  What is Shadow DOM?
  A hidden DOM tree attached to a normal element (the "shadow host").
  Web components use it so their HTML/CSS stays separate from the page.

      <div id="shadow_host">
        #shadow-root (open)              <- you see this in DevTools
          <span id="shadow_content">some text</span>
          <input type="text">
          <div id="nested_shadow_host">
            #shadow-root (open)          <- shadow DOM inside shadow DOM
              <div id="nested_shadow_content">nested text</div>

  Key rules
  1. CSS locators and getByRole/getByText/getByPlaceholder go into OPEN
     shadow roots AUTOMATICALLY. No special syntax is needed (unlike Selenium).
  2. XPath does NOT go into shadow DOM.
  3. CLOSED shadow roots (mode: 'closed') cannot be reached by locators.
  4. document.querySelector() in page.evaluate() does not go into shadow DOM
     either. You must use element.shadowRoot yourself.

  Practice page: http://watir.com/examples/shadow_dom.html
  (Note: the bondaracademy dialog page has no shadow DOM.)
=====================================================================
*/

const URL = "http://watir.com/examples/shadow_dom.html";

test.describe("Shadow DOM handling", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
  });

  // ================================================================
  // TOPIC 1 : Locate text inside a shadow root (CSS goes in automatically)
  // ================================================================
  test("1. Read text inside the shadow root", async ({ page }) => {
    // #shadow_content is INSIDE the shadow root; plain CSS still finds it
    await expect(page.locator("#shadow_content")).toHaveText("some text");
    await expect(page.locator(".info")).toHaveText("some text");
    await expect(page.getByText("some text")).toBeVisible();
  });

  // ================================================================
  // TOPIC 2 : Chaining from the shadow host (clearer, recommended)
  // ================================================================
  test("2. Chain locators from the shadow host", async ({ page }) => {
    const host = page.locator("#shadow_host");
    await expect(host.locator("#shadow_content")).toHaveText("some text");
    await expect(host.getByRole("link", { name: "scroll.html" })).toBeVisible();
  });

  // ================================================================
  // TOPIC 3 : Nested shadow DOM (shadow root inside a shadow root)
  // ================================================================
  test("3. Read text from the nested shadow root", async ({ page }) => {
    // Direct: Playwright goes through both shadow roots
    await expect(page.locator("#nested_shadow_content")).toHaveText("nested text");

    // Step-by-step chaining: host -> nested host -> content
    const nested = page
      .locator("#shadow_host")
      .locator("#nested_shadow_host")
      .locator("#nested_shadow_content");
    await expect(nested).toHaveText("nested text");
  });

  // ================================================================
  // TOPIC 4 : Form elements inside shadow DOM (textbox, checkbox)
  // ================================================================
  test("4a. Type into a textbox inside the shadow root", async ({ page }) => {
    const textbox = page.locator("#shadow_host input[type='text']");
    await textbox.fill("Playwright Shadow DOM");
    await expect(textbox).toHaveValue("Playwright Shadow DOM");

    await textbox.clear();
    await expect(textbox).toHaveValue("");
  });

  test("4b. Check and uncheck a checkbox inside the shadow root", async ({ page }) => {
    const checkbox = page.locator("#shadow_host input[type='checkbox']");
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  });

  test("4c. Upload a file inside the shadow root", async ({ page }) => {
    const fileInput = page.locator("#shadow_host input[type='file']");
    await fileInput.setInputFiles({
      name: "sample.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("hello shadow dom"),
    });
    const fileName = await fileInput.evaluate((el: HTMLInputElement) => el.files?.[0]?.name);
    expect(fileName).toBe("sample.txt");
  });

  // ================================================================
  // TOPIC 5 : XPath does NOT go into shadow DOM
  // ================================================================
  test("5. XPath cannot find shadow elements, CSS can", async ({ page }) => {
    await expect(page.locator("xpath=//span[@id='shadow_content']")).toHaveCount(0);
    await expect(page.locator("css=span#shadow_content")).toHaveCount(1);
  });

  // ================================================================
  // TOPIC 6 : JavaScript (page.evaluate) - you must use .shadowRoot yourself
  // ================================================================
  test("6. Use the shadowRoot in JavaScript", async ({ page }) => {
    const result = await page.evaluate(() => {
      const plain = document.querySelector("#shadow_content"); // null
      const host = document.querySelector("#shadow_host")!;
      const inside = host.shadowRoot!.querySelector("#shadow_content")!.textContent;
      const nested = host
        .shadowRoot!.querySelector("#nested_shadow_host")!
        .shadowRoot!.querySelector("#nested_shadow_content")!.textContent;
      return { plainIsNull: plain === null, inside, nested: nested?.trim() };
    });
    expect(result).toEqual({ plainIsNull: true, inside: "some text", nested: "nested text" });
  });
});

// ================================================================
// TOPIC 7 : Open vs CLOSED shadow root (demo page built with setContent)
// ================================================================
test("7. Closed shadow root cannot be reached by locators", async ({ page }) => {
  await page.setContent(`
    <div id="open-host"></div>
    <div id="closed-host"></div>
    <script>
      document.getElementById('open-host').attachShadow({ mode: 'open' })
        .innerHTML = '<button>Open Button</button>';
      document.getElementById('closed-host').attachShadow({ mode: 'closed' })
        .innerHTML = '<button>Closed Button</button>';
    </script>
  `);

  await expect(page.getByRole("button", { name: "Open Button" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Closed Button" })).toHaveCount(0);
  // Workaround: ask the developers for an open root or a test hook. Playwright cannot reach inside a closed root.
});
