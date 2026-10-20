# Playwright Interview Questions and Answers

## 1. What is Playwright?
Playwright is an automation library used to test web applications in real browsers. It can automate actions like clicking, typing, selecting, validating, and navigating across pages.

## 2. What is a test in Playwright?
A test is one scenario or user flow. Example:
```ts
test('login works', async ({ page }) => {
  await page.goto('https://example.com');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
});
```

## 3. What is a hook in Playwright?
A hook runs automatically before or after tests. The most common one is `test.beforeEach()`.
```ts
test.beforeEach(async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com');
});
```

## 4. What is `test.describe()`?
It groups related tests together for organization.
```ts
test.describe('Form Layouts page', () => {
  test('Input fields', async ({ page }) => {
    // test logic
  });
});
```

## 5. What is a locator?
A locator identifies an element on the page.
```ts
page.getByText('Forms')
page.getByRole('textbox', { name: 'Email' })
page.locator('nb-card', { hasText: 'Using the Grid' })
```

## 6. What are actions in Playwright?
Actions are browser interactions such as:
- click
- fill
- check
- hover
- selectOption
- dragTo

## 7. What is an assertion?
An assertion validates expected behavior.
```ts
await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('test@test.com');
```

## 8. What is `toBeChecked()`?
It verifies that a radio button or checkbox is selected.
```ts
await expect(page.getByRole('radio', { name: 'Option 2' })).toBeChecked();
```

## 9. Why use tags like `@smoke`?
Tags help filter tests.
```bash
npx playwright test --grep "@smoke"
```
This runs only the smoke tests.

## 10. Why is `beforeEach` useful?
It reduces repetition. You can open the app once before each test instead of writing the same navigation in every test.

## 11. What is `page.goto()`?
It opens a URL.
```ts
await page.goto('https://playground.bondaracademy.com');
```

## 12. Difference between `locator` and `getByRole`?
- `locator` is a general locator method
- `getByRole` is a more readable and robust locator for accessibility roles like button, textbox, checkbox, radio

## 13. What is `inputValue()`?
It reads the current value of an input field.
```ts
const value = await page.getByRole('textbox', { name: 'Email' }).inputValue();
```

## 14. What are common assertions in Playwright?
- `toHaveValue()`
- `toContainText()`
- `toBeVisible()`
- `not.toBeVisible()`
- `toBeChecked()`
- `not.toBeChecked()`

## 15. What is a browser dialog in Playwright?
It is a popup like alert, confirm, or prompt.
```ts
page.on('dialog', dialog => {
  dialog.accept();
});
```

## 16. How do you handle a dropdown?
HTML dropdown:
```ts
await page.getByRole('combobox').selectOption('info');
```
Custom dropdown:
```ts
await page.locator('nb-select').click();
await page.locator('nb-option', { hasText: 'bottom-end' }).click();
```

## 17. How do you handle tables in Playwright?
Use row or cell selectors and then verify values.
```ts
const row = page.getByRole('row', { name: 'twitter@outlook.com' });
await expect(row).toContainText('twitter@outlook.com');
```

## 18. What is the main purpose of Playwright tests?
To verify that an application works as expected in real browsers and catch UI issues early.

## 19. Why is `expect` important?
It verifies the actual state matches the expected behavior.

## 20. What makes Playwright beginner-friendly?
It has readable locators, simple API, reliable browser automation, and built-in assertions.
