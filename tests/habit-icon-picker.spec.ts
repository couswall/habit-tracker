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

const saveHabit = async (page: Page, name: string) => {
  await page.getByLabel('Habit name').fill(name);
  await page
    .getByRole('dialog', {name: 'Create habit'})
    .getByRole('button', {name: 'Create habit', exact: true})
    .click();
};

test('the desktop icon picker searches, filters and applies an icon that the editor restores', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: 'Change icon, Star'});
  const picker = page.getByRole('dialog', {name: 'Choose icon'});

  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(picker.getByRole('radio', {name: 'Icons'})).toBeChecked();
  await expect(picker.getByRole('radio', {name: 'Star'})).toBeChecked();
  await expect(picker.getByRole('radio', {name: 'Star'})).toBeFocused();
  await expect(picker.getByRole('radio')).toHaveCount(88 + 2);

  const chips = picker.getByRole('group', {name: 'Icon categories'});
  await chips.getByRole('button', {name: 'Finance'}).click();
  await expect(chips.getByRole('button', {name: 'Finance'})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(picker.getByRole('group', {name: 'Finance'}).getByRole('radio')).toHaveCount(8);
  await expect(picker.getByRole('radio', {name: 'Bar chart'})).toBeVisible();
  await expect(picker.getByRole('radio', {name: 'Star'})).toHaveCount(0);

  await picker.getByRole('searchbox', {name: 'Search icons'}).fill('book');
  await expect(chips.getByRole('button', {pressed: true})).toHaveCount(0);
  await expect(picker.getByRole('radio', {name: /book/i})).toHaveCount(4);
  await picker.getByRole('radio', {name: 'Book open'}).locator('..').click();
  await expect(picker.getByText('Book open', {exact: true})).toBeVisible();

  await picker.getByRole('searchbox', {name: 'Search icons'}).fill('xyz');
  await expect(picker.getByText('No icons match "xyz".')).toBeVisible();

  await picker.getByRole('button', {name: 'Apply icon'}).click();
  await expect(picker).toHaveCount(0);
  const applied = page.getByRole('button', {name: 'Change icon, Book open'});
  await expect(applied).toBeFocused();

  await saveHabit(page, 'Read a book');
  await page.getByRole('button', {name: 'Edit Read a book'}).click();
  await applied.click();
  await expect(picker.getByRole('radio', {name: 'Book open'})).toBeChecked();
  await expect(picker.getByRole('radio', {name: 'Book open'})).toBeFocused();
});

test('the icon draft is discarded by Cancel, Escape and close, and reset restores the default', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: /^Change icon/});
  const picker = page.getByRole('dialog', {name: 'Choose icon'});
  const choose = async (name: string) => {
    await trigger.click();
    await picker.getByRole('radio', {name}).locator('..').click();
  };

  await choose('Dumbbell');
  await picker.getByRole('button', {name: 'Cancel'}).click();
  await expect(trigger).toHaveAccessibleName('Change icon, Star');

  await choose('Dumbbell');
  await page.keyboard.press('Escape');
  await expect(picker).toHaveCount(0);
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
  await expect(trigger).toHaveAccessibleName('Change icon, Star');

  await choose('Dumbbell');
  await picker.getByRole('button', {name: 'Close icon picker'}).click();
  await expect(trigger).toHaveAccessibleName('Change icon, Star');

  await choose('Dumbbell');
  await picker.getByRole('button', {name: 'Apply icon'}).click();
  await expect(trigger).toHaveAccessibleName('Change icon, Dumbbell');

  await trigger.click();
  await picker.getByRole('radio', {name: 'Emojis'}).locator('..').click();
  await picker.getByRole('radio', {name: 'Grinning face'}).locator('..').click();
  await picker.getByRole('button', {name: 'Reset icon'}).click();
  await expect(picker.getByRole('radio', {name: 'Icons'})).toBeChecked();
  await expect(picker.getByRole('radio', {name: 'Star'})).toBeChecked();
  await picker.getByRole('button', {name: 'Apply icon'}).click();
  await expect(trigger).toHaveAccessibleName('Change icon, Star');
});

test('the emoji tab picks from categories, accepts a typed emoji and rejects other text', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: /^Change icon/});
  const picker = page.getByRole('dialog', {name: 'Choose icon'});
  const chips = picker.getByRole('group', {name: 'Emoji categories'});
  const entry = picker.getByLabel('Enter an emoji');

  await trigger.click();
  await picker.getByRole('radio', {name: 'Emojis'}).locator('..').click();
  await expect(chips.getByRole('button', {name: 'Smileys & emotion'})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await chips.getByRole('button', {name: 'Objects'}).click();
  await picker.getByRole('radio', {name: 'Books'}).locator('..').click();
  await expect(entry).toHaveValue('📚');

  await entry.fill('abc');
  await expect(entry).toHaveAttribute('aria-invalid', 'true');
  await expect(picker.getByText('Enter a single emoji.')).toBeVisible();
  await expect(picker.getByRole('radio', {name: 'Books'})).toBeChecked();

  await entry.fill('🦄');
  await expect(entry).toHaveAttribute('aria-invalid', 'false');
  await expect(picker.getByText('Custom emoji')).toBeVisible();
  await expect(picker.getByRole('radio', {checked: true})).toHaveCount(1);
  await expect(picker.getByRole('radio', {name: 'Emojis'})).toBeChecked();

  await picker.getByRole('searchbox', {name: 'Search emojis'}).fill('heart');
  await expect(chips.getByRole('button', {pressed: true})).toHaveCount(0);
  await picker.getByRole('radio', {name: 'Blue heart'}).locator('..').click();
  await picker.getByRole('button', {name: 'Apply icon'}).click();
  await expect(trigger).toHaveAccessibleName('Change icon, Blue heart');

  await saveHabit(page, 'Call family');
  await expect(page.getByRole('heading', {name: 'Call family'})).toContainText('💙');
  await page.getByRole('button', {name: 'Edit Call family'}).click();
  await trigger.click();
  await expect(picker.getByRole('radio', {name: 'Emojis'})).toBeChecked();
  await expect(chips.getByRole('button', {name: 'Symbols'})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(picker.getByRole('radio', {name: 'Blue heart'})).toBeFocused();
});

test('the mobile icon picker opens as a sheet and applies the choice', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: /^Change icon/});
  await trigger.click();

  const sheet = page.getByRole('dialog', {name: 'Choose icon'});
  await expect(sheet.getByRole('radio', {name: 'Star'})).toBeFocused();
  await sheet.getByRole('button', {name: 'Sports & fitness'}).click();
  await sheet.getByRole('radio', {name: 'Bike'}).locator('..').click();
  await expect(sheet.getByRole('button', {name: 'Apply icon'})).toBeInViewport();
  await sheet.getByRole('button', {name: 'Apply icon'}).click();
  await expect(sheet).toHaveCount(0);
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
  await expect(trigger).toHaveAccessibleName('Change icon, Bike');
});
