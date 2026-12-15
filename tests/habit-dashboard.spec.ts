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

test('creates and edits categories without stacking selector sheets', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  await page.getByRole('button', {name: 'Categories'}).click();
  await page
    .getByRole('dialog', {name: 'Choose categories'})
    .getByRole('button', {name: 'Create category'})
    .click();

  const categoryForm = page.getByRole('dialog', {name: 'Create Category'});
  expect((await categoryForm.boundingBox())?.height).toBeLessThan(400);
  const categoryName = categoryForm.getByLabel('Category name');
  await expect(categoryForm.getByRole('button', {name: 'Create Category'})).toBeDisabled();
  await categoryName.fill('Mindfulness');
  await categoryForm.getByRole('button', {name: 'Create Category'}).click();
  const selector = page.getByRole('dialog', {name: 'Choose categories'});
  await expect(selector.getByRole('button', {name: 'Edit Mindfulness'})).toBeVisible();

  await selector.getByRole('button', {name: 'Create category'}).click();
  const duplicateForm = page.getByRole('dialog', {name: 'Create Category'});
  await duplicateForm.getByLabel('Category name').fill('Fitness');
  await duplicateForm.getByRole('button', {name: 'Create Category'}).click();
  await expect(duplicateForm.getByRole('alert')).toHaveText(
    'A category with this name already exists.'
  );
  await expect(duplicateForm.getByLabel('Category name')).toHaveValue('Fitness');
  await duplicateForm.getByLabel('Category name').fill('Strength');
  await duplicateForm.getByRole('button', {name: 'Create Category'}).click();

  const selectorAfterCreate = page.getByRole('dialog', {name: 'Choose categories'});
  await selectorAfterCreate.getByRole('button', {name: 'Edit Strength'}).click();
  const editForm = page.getByRole('dialog', {name: 'Edit Category'});
  await expect(editForm.getByLabel('Category name')).toHaveValue('Strength');
  await expect(editForm.getByRole('button', {name: 'Save Changes'})).toBeDisabled();
  await editForm.getByLabel('Category name').fill('Strength training');
  await editForm.getByRole('button', {name: 'Save Changes'}).click();
  await expect(
    page.getByRole('dialog', {name: 'Choose categories'}).getByRole('button', {
      name: 'Edit Strength training',
    })
  ).toBeVisible();
  await page.getByRole('button', {name: 'Close category selector'}).click();
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();

  await page.setViewportSize({width: 390, height: 844});
  await page.getByRole('button', {name: 'Categories'}).click();
  const mobileSelector = page.getByRole('dialog', {name: 'Choose categories'});
  await expect(mobileSelector.getByRole('searchbox', {name: 'Search categories'})).toBeFocused();
  await mobileSelector.getByRole('button', {name: 'Close category selector'}).click();
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
});

test('selects created categories and deletes categories after confirmation', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: 'Categories'});
  await trigger.click();
  const selector = page.getByRole('dialog', {name: 'Choose categories'});
  await selector.getByRole('button', {name: 'Create category'}).click();
  const categoryForm = page.getByRole('dialog', {name: 'Create Category'});
  await categoryForm.getByLabel('Category name').fill('Mindfulness');
  await categoryForm.getByRole('button', {name: 'Create Category'}).click();

  await expect(selector.getByRole('button', {name: 'Mindfulness', exact: true})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(selector.getByText('1 selected')).toBeVisible();

  await selector.getByRole('button', {name: 'Delete Mindfulness'}).click();
  const deleteDialog = page.getByRole('dialog', {name: 'Delete category'});
  await expect(deleteDialog).toContainText('Are you sure you want to delete Mindfulness?');
  await deleteDialog.getByRole('button', {name: 'Cancel'}).click();
  await expect(selector.getByRole('button', {name: 'Delete Mindfulness'})).toBeVisible();

  await selector.getByRole('button', {name: 'Delete Mindfulness'}).click();
  await page
    .getByRole('dialog', {name: 'Delete category'})
    .getByRole('button', {name: 'Delete category'})
    .click();
  await expect(page.getByRole('dialog', {name: 'Delete category'})).toBeHidden();
  await expect(selector.getByRole('button', {name: 'Delete Mindfulness'})).toBeHidden();
  await expect(selector.getByText('0 selected')).toBeVisible();
  await page.getByRole('button', {name: 'Close category selector'}).click();
  await expect(trigger).toContainText('Select categories');
});

test('the desktop category sidebar takes focus and closes alone on Escape', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const habitDialog = page.getByRole('dialog', {name: 'Create habit'});
  const trigger = page.getByRole('button', {name: 'Categories'});
  await trigger.click();
  const selector = page.getByRole('dialog', {name: 'Choose categories'});
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(selector.getByRole('searchbox', {name: 'Search categories'})).toBeFocused();

  await selector.getByRole('button', {name: 'Health', exact: true}).click();
  await expect(trigger).toContainText('Health');
  await expect(selector.getByText('1 selected')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(selector).toHaveCount(0);
  await expect(habitDialog).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();

  await trigger.click();
  await selector.getByRole('button', {name: 'Close category selector'}).click();
  await expect(selector).toHaveCount(0);
  await expect(trigger).toContainText('Health');

  await habitDialog.getByRole('button', {name: 'Cancel'}).click();
  await page.getByRole('button', {name: 'Create your first habit'}).click();
  await expect(page.getByRole('button', {name: 'Categories'})).toContainText('Select categories');
});

test('the desktop sidebar switches editors over the schedule column and keeps drafts', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const habitDialog = page.getByRole('dialog', {name: 'Create habit'});
  const schedule = habitDialog.locator('section[aria-label="Schedule"]');
  const iconTrigger = page.getByRole('button', {name: /^Change icon/});
  const iconPicker = page.getByRole('dialog', {name: 'Choose icon'});
  const categories = page.getByRole('dialog', {name: 'Choose categories'});
  const colourPicker = page.getByRole('dialog', {name: 'Choose colour'});
  const dialogHeight = (await habitDialog.boundingBox())?.height;
  const scheduleBounds = await schedule.boundingBox();

  await iconTrigger.click();
  await expect(iconPicker).toBeVisible();
  expect(await iconPicker.boundingBox()).toEqual(scheduleBounds);
  await expect(schedule).toHaveAttribute('inert');
  await iconPicker.getByRole('radio', {name: 'Dumbbell'}).locator('..').click();

  await page.getByRole('button', {name: 'Categories'}).click();
  await expect(iconPicker).toBeHidden();
  await expect(iconTrigger).toHaveAttribute('aria-expanded', 'false');
  await categories.getByRole('button', {name: 'Fitness', exact: true}).click();
  await expect(page.getByRole('button', {name: 'Categories'})).toContainText('Fitness');

  await page.getByRole('button', {name: 'More colours'}).click();
  await expect(categories).toBeHidden();
  await colourPicker.getByRole('radio', {name: 'Coral'}).locator('..').click();
  await expect(
    page.getByRole('group', {name: 'Colour', exact: true}).getByRole('radio', {name: 'Coral'})
  ).toBeChecked();
  expect((await habitDialog.boundingBox())?.height).toBe(dialogHeight);

  await iconTrigger.click();
  await expect(iconPicker.getByRole('radio', {name: 'Dumbbell'})).toBeChecked();
  await expect(iconTrigger).toHaveAccessibleName('Change icon, Star');
  await iconPicker.getByRole('button', {name: 'Apply icon'}).click();
  await expect(iconTrigger).toHaveAccessibleName('Change icon, Dumbbell');
  await expect(iconPicker).toHaveCount(0);

  await page.getByRole('button', {name: 'More colours'}).click();
  await colourPicker.getByRole('button', {name: 'Close colour picker'}).click();
  await expect(colourPicker).toHaveCount(0);
  await expect(schedule).not.toHaveAttribute('inert');
  await expect(schedule).toBeVisible();
  expect((await habitDialog.boundingBox())?.height).toBe(dialogHeight);
});

test('the tablet category popover keeps keyboard focus, steps back and closes alone', async ({
  page,
}) => {
  await page.setViewportSize({width: 768, height: 900});
  await openCreateForm(page);
  const habitDialog = page.getByRole('dialog', {name: 'Create habit'});
  const trigger = page.getByRole('button', {name: 'Categories'});
  const selector = page.getByRole('dialog', {name: 'Choose categories'});
  const search = selector.getByRole('searchbox', {name: 'Search categories'});
  const createCategory = selector.getByRole('button', {name: 'Create category'});

  await trigger.click();
  await expect(selector).toHaveAttribute('aria-modal', 'true');
  await expect(search).toBeFocused();
  await search.press('Shift+Tab');
  await expect(createCategory).toBeFocused();
  await createCategory.press('Tab');
  await expect(search).toBeFocused();

  await createCategory.click();
  const categoryForm = page.getByRole('dialog', {name: 'Create Category'});
  await expect(categoryForm).toBeVisible();
  await expect(selector).toHaveCount(0);
  await categoryForm.getByRole('button', {name: 'Cancel'}).click();
  await expect(categoryForm).toHaveCount(0);
  await expect(search).toBeFocused();

  await selector.getByRole('button', {name: 'Health', exact: true}).click();
  await page.keyboard.press('Escape');
  await expect(selector).toHaveCount(0);
  await expect(habitDialog).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toContainText('Health');
});

test('unapplied editor drafts survive layout changes and are discarded on close', async ({
  page,
}) => {
  const desktop = {width: 1280, height: 900};
  const tablet = {width: 768, height: 900};
  const mobile = {width: 390, height: 844};
  await page.setViewportSize(desktop);
  await openCreateForm(page);

  const iconTrigger = page.getByRole('button', {name: /^Change icon/});
  const iconPicker = page.getByRole('dialog', {name: 'Choose icon'});
  const dumbbell = iconPicker.getByRole('radio', {name: 'Dumbbell'});
  await iconTrigger.click();
  await dumbbell.locator('..').click();
  for (const viewport of [tablet, mobile, desktop]) {
    await page.setViewportSize(viewport);
    await expect(dumbbell).toBeChecked();
  }
  await iconPicker.getByRole('button', {name: 'Cancel'}).click();
  await expect(iconTrigger).toHaveAccessibleName('Change icon, Star');
  await iconTrigger.click();
  await expect(iconPicker.getByRole('radio', {name: 'Star', exact: true})).toBeChecked();
  await iconPicker.getByRole('button', {name: 'Cancel'}).click();

  const custom = page.getByRole('dialog', {name: 'Custom colour'});
  const catalogue = page.getByRole('dialog', {name: 'Choose colour'});
  await page.getByRole('button', {name: 'More colours'}).click();
  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await custom.getByLabel('HEX').fill('#d4a373');
  for (const viewport of [tablet, mobile, desktop]) {
    await page.setViewportSize(viewport);
    await expect(custom.getByLabel('HEX')).toHaveValue('#d4a373');
  }
  await custom.getByRole('button', {name: 'Close colour picker'}).click();
  await page.getByRole('button', {name: 'More colours'}).click();
  await expect(catalogue).toBeVisible();
  await catalogue.getByRole('button', {name: 'Close colour picker'}).click();

  const search = page.getByRole('searchbox', {name: 'Search categories'});
  await page.getByRole('button', {name: 'Categories'}).click();
  await search.fill('Fit');
  for (const viewport of [tablet, mobile, desktop]) {
    await page.setViewportSize(viewport);
    await expect(search).toHaveValue('Fit');
  }
});

test('mobile category sheets go back to the category selector', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await openCreateForm(page);
  await page.getByRole('button', {name: 'Categories'}).click();
  const selector = page.getByRole('dialog', {name: 'Choose categories'});

  await selector.getByRole('button', {name: 'Create category'}).click();
  const categoryForm = page.getByRole('dialog', {name: 'Create Category'});
  await categoryForm.getByRole('button', {name: 'Back to categories'}).click();
  await expect(categoryForm).toHaveCount(0);
  await expect(selector).toBeVisible();

  await selector.getByRole('button', {name: 'Delete Health'}).click();
  const deleteDialog = page.getByRole('dialog', {name: 'Delete category'});
  await deleteDialog.getByRole('button', {name: 'Back to categories'}).click();
  await expect(deleteDialog).toHaveCount(0);
  await expect(selector.getByRole('button', {name: 'Delete Health'})).toBeVisible();
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeAttached();
});

test('category dialogs step back on Escape and leave the category flow on close', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const trigger = page.getByRole('button', {name: 'Categories'});
  const selector = page.getByRole('dialog', {name: 'Choose categories'});
  const categoryForm = page.getByRole('dialog', {name: 'Create Category'});

  await trigger.click();
  await selector.getByRole('button', {name: 'Create category'}).click();
  await categoryForm.getByLabel('Category name').press('Escape');
  await expect(categoryForm).toHaveCount(0);
  await expect(selector).toBeVisible();

  await selector.getByRole('button', {name: 'Create category'}).click();
  await categoryForm.getByRole('button', {name: 'Close categories'}).click();
  await expect(categoryForm).toHaveCount(0);
  await expect(selector).toHaveCount(0);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
});

test('starts with Daily, clears incompatible schedules, and reopens the saved edit form', async ({
  page,
}) => {
  await openCreateForm(page);
  const name = page.getByLabel('Habit name');
  const period = page.getByRole('group', {name: 'Goal period'});
  const frequency = page.getByRole('group', {name: 'Frequency', exact: true});
  const summary = page.getByRole('status');

  await expect(period.getByRole('radio', {name: 'Daily', exact: true})).toBeChecked();
  await expect(frequency).toHaveCount(0);
  await expect(summary).toHaveText('This habit is scheduled for every day.');
  await name.fill('Play guitar');
  await page.getByLabel('Description').fill('Practise chord changes');

  await period.getByText('Weekly', {exact: true}).click();
  await expect(frequency.getByRole('radio', {name: 'Specific days of the week'})).toBeChecked();
  await expect(frequency.getByRole('radio', {name: 'Number of days per week'})).toBeVisible();
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await expect(page.getByText('Select at least one weekday.')).toBeVisible();
  const weekdays = page.getByRole('group', {name: 'Days of the week'});
  await expect(weekdays.getByRole('button')).toHaveCount(7);
  const monday = weekdays.getByRole('button', {name: 'Monday'});
  await expect(monday).toBeFocused();
  await monday.press('Space');
  await expect(monday).toHaveAttribute('aria-pressed', 'true');
  await weekdays.getByRole('button', {name: 'Friday'}).click();
  await expect(summary).toHaveText('Every Monday and Friday');

  await frequency.getByText(/^Number of days per /).click();
  await expect(weekdays).toHaveCount(0);
  await page.getByRole('spinbutton', {name: 'Days per week'}).fill('2.5');
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await expect(page.getByText('Enter a whole number from 1 to 7.')).toBeVisible();
  await expect(page.getByRole('spinbutton', {name: 'Days per week'})).toBeFocused();
  await page.getByRole('spinbutton', {name: 'Days per week'}).fill('2');
  await page.getByRole('button', {name: 'Increase days per week'}).click();
  await expect(summary).toHaveText('3 days per week');
  await frequency.getByText(/^Specific days of the /).click();
  await expect(monday).toHaveAttribute('aria-pressed', 'false');
  await frequency.getByText(/^Number of days per /).click();
  await expect(page.getByRole('spinbutton', {name: 'Days per week'})).toHaveValue('');

  await period.getByText('Monthly', {exact: true}).click();
  await expect(frequency.getByRole('radio', {name: 'Specific days of the month'})).toBeChecked();
  await expect(frequency.getByRole('radio', {name: 'Number of days per month'})).toBeVisible();
  await expect(page.getByRole('spinbutton', {name: 'Days per week'})).toHaveCount(0);
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await expect(page.getByText('Select at least one day of the month.')).toBeVisible();
  const monthDays = page.getByRole('group', {name: 'Days of the month'});
  await expect(monthDays.getByRole('button')).toHaveCount(31);
  await monthDays.getByRole('button', {name: 'Day 31', exact: true}).click();
  await monthDays.getByRole('button', {name: 'Day 1', exact: true}).click();
  await expect(summary).toHaveText('On the 1st and 31st of every month');
  await frequency.getByText(/^Number of days per /).click();
  await expect(monthDays).toHaveCount(0);
  await page.getByRole('spinbutton', {name: 'Days per month'}).fill('15');
  await expect(summary).toHaveText('15 days per month');
  await expect(name).toHaveValue('Play guitar');
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await expect(page.getByRole('heading', {name: 'Your habits'})).toBeVisible();

  await page.getByRole('button', {name: 'Edit Play guitar'}).click();
  await expect(name).toHaveValue('Play guitar');
  await expect(page.getByLabel('Description')).toHaveValue('Practise chord changes');
  await expect(period.getByRole('radio', {name: 'Monthly', exact: true})).toBeChecked();
  await expect(frequency.getByRole('radio', {name: 'Number of days per month'})).toBeChecked();
  await expect(page.getByRole('spinbutton', {name: 'Days per month'})).toHaveValue('15');
  await page.getByLabel('Description').fill('');
  await period.getByText('Daily', {exact: true}).click();
  await page.getByRole('button', {name: 'Save changes'}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByText('Every day')).toBeVisible();
});

test('chooses a habit colour and restores it in the editor', async ({page}) => {
  await openCreateForm(page);
  const colour = page.getByRole('group', {name: 'Colour', exact: true});

  await expect(colour.getByRole('radio')).toHaveCount(4);
  await expect(colour.getByRole('radio', {name: 'Sky'})).toBeChecked();
  await colour.getByRole('radio', {name: 'Sky'}).focus();
  await page.keyboard.press('ArrowRight');
  await expect(colour.getByRole('radio', {name: 'Green'})).toBeChecked();
  await colour.getByRole('radio', {name: 'Lavender'}).locator('..').click();
  await expect(colour.getByRole('radio', {name: 'Lavender'})).toBeChecked();
  await expect(colour.getByRole('radio', {name: 'Green'})).not.toBeChecked();

  await page.getByLabel('Habit name').fill('Read a book');
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await page.getByRole('button', {name: 'Edit Read a book'}).click();
  await expect(colour.getByRole('radio', {name: 'Lavender'})).toBeChecked();
});

test('the desktop colour catalogue selects, resets and keeps the choice visible', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const habitDialog = page.getByRole('dialog', {name: 'Create habit'});
  const colour = page.getByRole('group', {name: 'Colour', exact: true});
  const more = colour.getByRole('button', {name: 'More colours'});
  const picker = page.getByRole('dialog', {name: 'Choose colour'});
  const catalogue = picker.getByRole('group', {name: 'Colour catalogue'});

  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  await expect(catalogue.getByRole('radio')).toHaveCount(20);
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeChecked();
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeFocused();

  await catalogue.getByRole('radio', {name: 'Coral'}).locator('..').click();
  await expect(catalogue.getByRole('radio', {name: 'Coral'})).toBeChecked();
  await page.keyboard.press('Escape');
  await expect(picker).toHaveCount(0);
  await expect(habitDialog).toBeVisible();
  await expect(more).toBeFocused();
  await expect(colour.getByRole('radio', {name: 'Coral'})).toBeChecked();
  await expect(colour.getByRole('radio')).toHaveCount(5);

  await more.click();
  await picker.getByRole('button', {name: 'Reset colour'}).click();
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeChecked();
  await catalogue.getByRole('radio', {name: 'Teal'}).locator('..').click();
  await picker.getByRole('button', {name: 'Close colour picker'}).click();
  await expect(picker).toHaveCount(0);
  await expect(colour.getByRole('radio', {name: 'Coral'})).toHaveCount(0);
  await expect(colour.getByRole('radio', {name: 'Teal'})).toBeChecked();

  await page.getByLabel('Habit name').fill('Meditate');
  await habitDialog.getByRole('button', {name: 'Create habit', exact: true}).click();
  await page.getByRole('button', {name: 'Edit Meditate'}).click();
  await expect(colour.getByRole('radio', {name: 'Teal'})).toBeChecked();
});

test('the mobile colour catalogue opens as a sheet', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await openCreateForm(page);
  const colour = page.getByRole('group', {name: 'Colour', exact: true});
  await colour.getByRole('button', {name: 'More colours'}).click();

  const sheet = page.getByRole('dialog', {name: 'Choose colour'});
  await expect(sheet.getByRole('radio')).toHaveCount(20);
  await sheet.getByRole('radio', {name: 'Mint'}).locator('..').click();
  await sheet.getByRole('button', {name: 'Close colour picker'}).click();
  await expect(sheet).toHaveCount(0);
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
  await expect(colour.getByRole('radio', {name: 'Mint'})).toBeChecked();
});

test('the desktop custom colour applies a hex code and restores it in the editor', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const habitDialog = page.getByRole('dialog', {name: 'Create habit'});
  const colour = page.getByRole('group', {name: 'Colour', exact: true});
  const more = colour.getByRole('button', {name: 'More colours'});
  const custom = page.getByRole('dialog', {name: 'Custom colour'});

  await more.click();
  await page
    .getByRole('dialog', {name: 'Choose colour'})
    .getByRole('button', {name: 'Custom colour'})
    .click();
  await expect(custom.getByRole('slider', {name: 'Color'})).toBeFocused();
  await expect(custom.getByRole('slider', {name: 'Hue'})).toBeVisible();
  await expect(custom.getByLabel('HEX')).toHaveValue('#5DADE2');
  await expect(custom.getByRole('button', {name: 'Apply colour'})).toBeInViewport({ratio: 1});

  await custom.getByLabel('HEX').fill('#d4a37');
  await expect(custom.getByLabel('HEX')).toHaveAttribute('aria-invalid', 'true');
  await expect(custom.getByRole('button', {name: 'Apply colour'})).toBeDisabled();
  await custom.getByLabel('HEX').fill('#d4a373');
  await expect(custom.getByText('#D4A373', {exact: true})).toBeVisible();
  await expect(custom.getByText('#5DADE2', {exact: true})).toBeVisible();
  await custom.getByRole('button', {name: 'Apply colour'}).click();

  await expect(custom).toHaveCount(0);
  await expect(more).toBeFocused();
  await expect(colour.getByRole('radio')).toHaveCount(5);
  await expect(colour.getByRole('radio', {name: 'Custom colour'})).toBeChecked();
  await expect(colour.getByRole('radio', {name: 'Custom colour'})).toHaveValue('#D4A373');

  await page.getByLabel('Habit name').fill('Journal');
  await habitDialog.getByRole('button', {name: 'Create habit', exact: true}).click();
  await page.getByRole('button', {name: 'Edit Journal'}).click();
  await expect(colour.getByRole('radio', {name: 'Custom colour'})).toBeChecked();
  await expect(colour.getByRole('radio', {name: 'Custom colour'})).toHaveValue('#D4A373');
});

test('the custom colour draft is discarded by Escape, Cancel and close', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const colour = page.getByRole('group', {name: 'Colour', exact: true});
  const catalogue = page.getByRole('dialog', {name: 'Choose colour'});
  const custom = page.getByRole('dialog', {name: 'Custom colour'});

  await colour.getByRole('button', {name: 'More colours'}).click();
  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await page.keyboard.press('ArrowRight');
  await expect(custom.getByLabel('HEX')).not.toHaveValue('#5DADE2');
  await page.keyboard.press('Escape');
  await expect(catalogue).toBeVisible();
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeChecked();
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeFocused();

  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await custom.getByRole('slider', {name: 'Hue'}).focus();
  await page.keyboard.press('ArrowRight');
  await expect(custom.getByLabel('HEX')).not.toHaveValue('#5DADE2');
  await custom.getByRole('button', {name: 'Cancel'}).click();
  await expect(catalogue.getByRole('radio', {name: 'Sky'})).toBeChecked();

  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await custom.getByLabel('HEX').fill('#123456');
  await custom.getByRole('button', {name: 'Back to colour catalogue'}).click();
  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await expect(custom.getByLabel('HEX')).toHaveValue('#5DADE2');
  await custom.getByRole('button', {name: 'Close colour picker'}).click();
  await expect(custom).toHaveCount(0);
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
  await expect(colour.getByRole('radio')).toHaveCount(4);
  await expect(colour.getByRole('radio', {name: 'Sky'})).toBeChecked();
});

test('the mobile custom colour step opens in the sheet', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await openCreateForm(page);
  const colour = page.getByRole('group', {name: 'Colour', exact: true});
  const catalogue = page.getByRole('dialog', {name: 'Choose colour'});
  const custom = page.getByRole('dialog', {name: 'Custom colour'});

  await colour.getByRole('button', {name: 'More colours'}).click();
  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await expect(custom.getByRole('slider', {name: 'Color'})).toBeFocused();
  await custom.getByRole('button', {name: 'Back to colour catalogue'}).click();
  await expect(catalogue.getByRole('radio')).toHaveCount(20);

  await catalogue.getByRole('button', {name: 'Custom colour'}).click();
  await custom.getByLabel('HEX').fill('1f2937');
  const bounds = await custom.boundingBox();
  expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(844);
  await custom.getByRole('button', {name: 'Apply colour'}).click();
  await expect(custom).toHaveCount(0);
  await expect(page.getByRole('dialog', {name: 'Create habit'})).toBeVisible();
  await expect(colour.getByRole('radio', {name: 'Custom colour'})).toHaveValue('#1F2937');
});

test('specific day selections are restored in the editor', async ({page}) => {
  await openCreateForm(page);
  const period = page.getByRole('group', {name: 'Goal period'});
  const name = page.getByLabel('Habit name');
  const save = page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true});

  await name.fill('Gym');
  await period.getByText('Weekly', {exact: true}).click();
  await page.getByRole('button', {name: 'Wednesday'}).click();
  await save.click();
  await page.getByRole('button', {name: 'Edit Gym'}).click();
  await expect(page.getByRole('button', {name: 'Wednesday'})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByRole('button', {name: 'Thursday'})).toHaveAttribute(
    'aria-pressed',
    'false'
  );
  await page.getByRole('button', {name: 'Cancel'}).click();

  await page.getByRole('button', {name: 'Create habit', exact: true}).click();
  await name.fill('Review finances');
  await period.getByText('Monthly', {exact: true}).click();
  await page.getByRole('button', {name: 'Day 15', exact: true}).click();
  await save.click();
  await expect(page.getByRole('heading', {name: 'Review finances'})).toBeVisible();
  await page.getByRole('button', {name: 'Edit Review finances'}).click();
  await expect(period.getByRole('radio', {name: 'Monthly', exact: true})).toBeChecked();
  await expect(page.getByRole('button', {name: 'Day 15', exact: true})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByRole('status')).toHaveText('On the 15th of every month');
});

test('the desktop schedule summary shows only while an editor covers the schedule', async ({
  page,
}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await openCreateForm(page);
  const dialog = page.getByRole('dialog', {name: 'Create habit'});
  const summary = dialog.getByRole('region', {name: 'Schedule summary'});
  const picker = page.getByRole('dialog', {name: 'Choose colour'});

  await dialog.getByRole('group', {name: 'Goal period'}).getByText('Weekly', {exact: true}).click();
  await dialog.getByRole('button', {name: 'Tuesday'}).click();
  await expect(dialog.getByRole('status')).toHaveText('Every Tuesday');
  await expect(summary).toHaveCount(0);

  await dialog.getByRole('button', {name: 'More colours'}).click();
  await expect(picker).toBeVisible();
  await expect(summary).toBeVisible();
  await expect(summary).toContainText('Every Tuesday');
  await expect(summary.getByRole('button')).toHaveCount(0);
  expect((await summary.boundingBox())?.height).toBeLessThanOrEqual(44);

  await picker.getByRole('button', {name: 'Close colour picker'}).click();
  await expect(summary).toHaveCount(0);
});

test('monthly picker scrolls on mobile while the actions remain available', async ({page}) => {
  await page.setViewportSize({width: 390, height: 700});
  await openCreateForm(page);

  const dialog = page.getByRole('dialog');
  await dialog.getByText('Monthly', {exact: true}).click();
  await dialog.getByRole('button', {name: 'Day 31', exact: true}).click();
  await expect(dialog.getByRole('button', {name: 'Create habit'})).toBeInViewport();
  await expect(dialog.getByRole('button', {name: 'Close'})).toBeInViewport();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('button', {name: 'Create your first habit'})).toBeFocused();
});

for (const viewport of [
  {width: 320, height: 568},
  {width: 768, height: 720},
  {width: 1280, height: 1024},
]) {
  test(`habit editor fits a ${viewport.width}px viewport across all schedules`, async ({page}) => {
    await page.setViewportSize(viewport);
    await openCreateForm(page);

    const dialog = page.getByRole('dialog');
    const period = dialog.getByRole('group', {name: 'Goal period'});
    const submit = dialog.getByRole('button', {name: 'Create habit'});
    const isTwoColumn = viewport.width >= 1024;
    const expectedWidth = isTwoColumn ? 960 : viewport.width < 640 ? viewport.width : 448;
    const expectLayoutToFit = async () => {
      await expect(submit).toBeInViewport();
      await expect(dialog.getByRole('button', {name: 'Close'})).toBeInViewport();
      const bounds = await dialog.boundingBox();
      expect(bounds?.width).toBe(expectedWidth);
      expect(bounds?.height).toBeLessThanOrEqual(viewport.height);
      if (isTwoColumn) {
        expect(bounds?.height).toBe(dailyHeight);
        await expect
          .poll(() =>
            dialog.evaluate((element) => {
              const scroller = element.querySelector('.dialog-scroll');
              return scroller ? scroller.scrollHeight <= scroller.clientHeight : false;
            })
          )
          .toBe(true);
      }
      await expect
        .poll(() =>
          dialog.evaluate((element) =>
            [element, ...element.querySelectorAll('form, fieldset')].every(
              (container) => container.scrollWidth <= container.clientWidth
            )
          )
        )
        .toBe(true);
    };

    const dailyHeight = (await dialog.boundingBox())?.height;
    await expectLayoutToFit();
    if (viewport.width >= 640 && !isTwoColumn) {
      expect(dailyHeight).toBeLessThan(700);
    }
    for (const {label, unit} of [
      {label: 'Weekly', unit: 'week'},
      {label: 'Monthly', unit: 'month'},
    ]) {
      await period.getByText(label, {exact: true}).click();
      await expect(dialog.getByRole('group', {name: `Days of the ${unit}`})).toBeAttached();
      await expectLayoutToFit();
      await dialog.getByText(`Number of days per ${unit}`, {exact: true}).click();
      await expect(dialog.getByRole('spinbutton', {name: `Days per ${unit}`})).toBeAttached();
      await expectLayoutToFit();
    }
  });
}
