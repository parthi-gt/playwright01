import { test, expect } from '@playwright/test';

test('Admin can log in, search users, and log out', async ({ page }) => {
	await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

	await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
	await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
	await page.getByRole('button', { name: 'Login' }).click();

	await expect(page).toHaveURL(/dashboard/);
	await page.getByRole('link', { name: 'Admin' }).click();
	await expect(page).toHaveURL(/admin\/viewSystemUsers/);
	await page.getByRole('button', { name: 'Search' }).click();

	await page.getByText('manda user', { exact: true }).click();
	await page.getByText('Logout', { exact: true }).click();

	await expect(page).toHaveURL(/auth\/login/);
});
