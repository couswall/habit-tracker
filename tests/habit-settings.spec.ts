import {expect, type Page, test} from '@playwright/test';

test.beforeEach(async ({context, page, baseURL}) => {
  if (!baseURL) throw new Error('Expected a test base URL.');
  await context.addCookies([{name: 'refresh_token', value: 'test', url: baseURL}]);
  await page.route('**/test-api/auth/refresh', (route) =>
    route.fulfill({json: {access_token: 'test-access-token'}})
  );
});

const openCreateForm = async (page: Page) => {
  await page.goto('/dashboard');
  await page.getByRole('button', {name: 'Create your first habit'}).click();
};

const reactivateNote =
  'You can reactivate this habit at any time without losing your previous progress.';

test('a new habit starts active and can be paused, saved and reactivated', async ({page}) => {
  await openCreateForm(page);
  const dialog = page.getByRole('dialog', {name: 'Create habit'});
  const toggle = dialog.getByRole('switch', {name: 'Active habit'});

  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await expect(toggle).toHaveAccessibleDescription(
    'This habit is included in your regular tracking.'
  );
  await expect(dialog.getByText(reactivateNote)).toHaveCount(0);

  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(toggle).toHaveAccessibleDescription(
    'This habit is paused. Your existing progress is preserved.'
  );
  await expect(dialog.getByText(reactivateNote)).toBeVisible();

  await dialog.getByLabel('Habit name').fill('Read');
  await dialog.getByRole('button', {name: 'Create habit', exact: true}).click();
  const item = page.getByRole('listitem').filter({hasText: 'Read'});
  await expect(item.getByText('Paused', {exact: true})).toBeVisible();

  await page.getByRole('button', {name: 'Edit Read'}).click();
  const editor = page.getByRole('dialog', {name: 'Edit habit'});
  const editToggle = editor.getByRole('switch', {name: 'Active habit'});
  await expect(editToggle).toHaveAttribute('aria-checked', 'false');
  await editToggle.click();
  await editor.getByRole('button', {name: 'Save changes'}).click();
  await expect(item.getByText('Paused', {exact: true})).toHaveCount(0);
});
