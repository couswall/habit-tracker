import {expect, type Page, test} from '@playwright/test';

import {habitsStorageKey} from '@/features/habits/infrastructure/habit.local.repository';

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

test('starts with Daily, clears incompatible schedules, and reloads the saved edit form', async ({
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

  const snapshot = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? '{}'),
    habitsStorageKey
  );
  expect(snapshot).toEqual({
    version: 1,
    habits: [
      {
        id: expect.any(String),
        name: 'Play guitar',
        description: 'Practise chord changes',
        schedule: {goalPeriod: 'monthly', frequencyType: 'flexible', targetDays: 15},
      },
    ],
  });

  await page.reload();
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
  const edited = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? '{}'),
    habitsStorageKey
  );
  expect(edited.habits).toEqual([
    {
      id: snapshot.habits[0].id,
      name: 'Play guitar',
      schedule: {goalPeriod: 'daily', frequencyType: 'every_day'},
    },
  ]);
});

test('a failed write keeps the draft open and retry can save', async ({page}) => {
  await openCreateForm(page);
  await page.getByLabel('Habit name').fill('Meditate');
  await page.evaluate(() => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = (key, value) => {
      Storage.prototype.setItem = setItem;
      throw new DOMException(
        `Unable to store ${key} (${value.length} bytes)`,
        'QuotaExceededError'
      );
    };
  });
  const save = page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true});
  await save.click();
  await expect(
    page.getByRole('alert').filter({hasText: 'The habit could not be saved.'})
  ).toBeVisible();
  await expect(page.getByLabel('Habit name')).toHaveValue('Meditate');
  await save.click();
  await expect(page.getByRole('heading', {name: 'Meditate'})).toBeVisible();
});

test('a failed refresh keeps the saved edit visible and can be retried', async ({page}) => {
  await openCreateForm(page);
  await page.getByLabel('Habit name').fill('Meditate');
  await page.getByRole('dialog').getByRole('button', {name: 'Create habit', exact: true}).click();
  await page.getByRole('button', {name: 'Edit Meditate'}).click();
  await page.getByLabel('Habit name').fill('Read');

  await page.evaluate((habitsKey) => {
    const {getItem, setItem} = Storage.prototype;
    Storage.prototype.setItem = function (key, value) {
      setItem.call(this, key, value);
      if (key !== habitsKey) return;
      Storage.prototype.setItem = setItem;
      Storage.prototype.getItem = function (readKey) {
        if (readKey !== habitsKey) return getItem.call(this, readKey);
        Storage.prototype.getItem = getItem;
        throw new DOMException('Temporary read failure', 'SecurityError');
      };
    };
  }, habitsStorageKey);

  await page.getByRole('button', {name: 'Save changes'}).click();
  const refreshError = page.getByRole('main').getByRole('alert');
  await expect(refreshError).toHaveText('Could not refresh habits.');
  await page.getByRole('button', {name: 'Edit Read'}).click();
  await expect(page.getByLabel('Habit name')).toHaveValue('Read');
  await page.getByRole('button', {name: 'Cancel'}).click();
  await page.getByRole('button', {name: 'Retry refresh'}).click();
  await expect(refreshError).toHaveCount(0);
  await expect(page.getByRole('heading', {name: 'Read'})).toBeVisible();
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
  await page.reload();
  await page.getByRole('button', {name: 'Edit Review finances'}).click();
  await expect(period.getByRole('radio', {name: 'Monthly', exact: true})).toBeChecked();
  await expect(page.getByRole('button', {name: 'Day 15', exact: true})).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByRole('status')).toHaveText('On the 15th of every month');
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
    const expectLayoutToFit = async () => {
      await expect(submit).toBeInViewport();
      await expect(dialog.getByRole('button', {name: 'Close'})).toBeInViewport();
      const bounds = await dialog.boundingBox();
      expect(bounds?.width).toBe(viewport.width < 640 ? viewport.width : 448);
      expect(bounds?.height).toBeLessThanOrEqual(viewport.height);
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

    await expectLayoutToFit();
    const dailyBounds = await dialog.boundingBox();
    if (viewport.width >= 640) {
      expect(dailyBounds?.height).toBeLessThan(600);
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
