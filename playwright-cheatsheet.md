# Playwright Quick Notes

## 1. Import
```ts
import { test, expect } from '@playwright/test';
```

## 2. Test structure
```ts
test('example test', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com');
  await expect(page).toHaveTitle(/Bondar/);
});
```

## 3. Hook: beforeEach
```ts
test.beforeEach(async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com');
});
```

## 4. Group tests
```ts
test.describe('Form Layouts page', () => {
  test('Input fields', async ({ page }) => {
    // logic
  });
});
```

## 5. Test tags / annotation
```ts
test('Input fields', { tag: ['@smoke', '@fields'] }, async ({ page }) => {
  // logic
});
```

## 6. Locators
```ts
page.getByText('Forms')
page.getByRole('textbox', { name: 'Email' })
page.locator('nb-card', { hasText: 'Using the Grid' })
```

## 7. Common actions
```ts
await page.getByText('Forms').click();
await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
await page.getByRole('radio', { name: 'Option 2' }).check();
await page.getByRole('button', { name: 'Top' }).hover();
```

## 8. Assertions
```ts
await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('test@test.com');
await expect(page.getByRole('radio', { name: 'Option 2' })).toBeChecked();
await expect(page.getByText('Submit')).toBeVisible();
```

## 9. Input value read
```ts
const value = await page.getByRole('textbox', { name: 'Email' }).inputValue();
```

## 10. Dropdowns
```ts
await page.getByRole('combobox').selectOption('info');
```

## 11. Dialogs
```ts
page.on('dialog', dialog => {
  expect(dialog.message()).toEqual('Are you sure you want to delete?');
  dialog.accept();
});
```

## 12. Tables
```ts
const row = page.getByRole('row', { name: 'twitter@outlook.com' });
await expect(row).toContainText('twitter@outlook.com');
```

## 13. Important command examples
```bash
npx playwright test
npx playwright test --headed
npx playwright test --grep "@smoke"
npx playwright show-report
```

## 14. Very short memory formula
Playwright = locate + act + assert

- locate = find the element
- act = click / fill / check
- assert = check the result

## 15. Example workflow
```ts
test('login flow', async ({ page }) => {
  await page.goto('https://example.com');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Welcome')).toBeVisible();
});
```
