import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AdminUsersPage } from '../pages/AdminUsersPage';
import { AddUserPage } from '../pages/AddUserPage';

/**
 * OrangeHRM - Create User (via UI) + Search Created User (via UI)
 *
 * Performs the real user actions in the browser, and captures the actual
 * POST (create) and GET (search) calls the UI fires so we can assert on them.
 * Username/password are timestamp-based so the test is safely re-runnable.
 */

const ADMIN_USERNAME = 'Admin';
const ADMIN_PASSWORD = 'admin123';

const timestamp = Date.now();
const NEW_USERNAME = `Testuser_${timestamp}`;
const NEW_PASSWORD = `Pass@${timestamp}`.slice(0, 20);

test('Create user via UI and verify it via search (using real underlying APIs)', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const adminUsersPage = new AdminUsersPage(page);
  const addUserPage = new AddUserPage(page);

  // ---------- STEP 1: Login ----------
  await loginPage.goto();
  await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
  await page.screenshot({ path: 'test-results/01-logged-in.png' });

  // ---------- STEP 2: Go to Admin > Add User and fill the form ----------
  await adminUsersPage.openAdminMenu();
  await adminUsersPage.clickAdd();

  await addUserPage.selectUserRole('Admin');
  await addUserPage.selectEmployee('test');
  await addUserPage.selectStatus('Enabled');
  await addUserPage.fillCredentials(NEW_USERNAME, NEW_PASSWORD);
  await page.screenshot({ path: 'test-results/02-add-user-form-filled.png' });

  // ---------- STEP 3: Save and verify the real POST ----------
  const createResponse = await addUserPage.save();
  expect(createResponse.ok(), `Create user API failed: ${createResponse.status()}`).toBeTruthy();

  const createBody = await createResponse.json();
  const createdUserId = createBody?.data?.id;
  expect(createdUserId, 'Expected created user id in the API response').toBeTruthy();
  console.log(`Created user "${NEW_USERNAME}" with id ${createdUserId}`);
  await page.screenshot({ path: 'test-results/03-user-created.png' });

  // ---------- STEP 4: Back to the Users list and search ----------
  await adminUsersPage.openAdminMenu();
  const searchResponse = await adminUsersPage.searchUser(NEW_USERNAME);

  expect(searchResponse.ok(), `Search API failed: ${searchResponse.status()}`).toBeTruthy();
  const searchBody = await searchResponse.json();
  const usernames: string[] = (searchBody?.data || []).map((u: any) => u.userName);
  expect(usernames, 'Expected the newly created username in search API results').toContain(NEW_USERNAME);

  // ---------- STEP 5: Confirm visually in the table ----------
  await expect(adminUsersPage.userInTable(NEW_USERNAME)).toBeVisible();
  await page.screenshot({ path: 'test-results/04-user-found-in-search.png' });
});
