import {expect, test} from '@playwright/test';

import {getHabitPeriodProgress, isHabitScheduledOn} from '@/features/habits/domain/habit.calendar';
import {
  dailySchedule,
  formatHabitSchedule,
  habitScheduleSchema,
} from '@/features/habits/domain/habit.schedule';
import {
  habitsStorageKey,
  readHabits,
  saveHabit,
} from '@/features/habits/infrastructure/habit.local.repository';

const validSchedules = [
  dailySchedule,
  {goalPeriod: 'weekly', frequencyType: 'specific_days', daysOfWeek: [5, 1, 3]},
  {goalPeriod: 'weekly', frequencyType: 'flexible', targetDays: 3},
  {goalPeriod: 'monthly', frequencyType: 'specific_days', daysOfMonth: [31, 1, 15]},
  {goalPeriod: 'monthly', frequencyType: 'flexible', targetDays: 15},
];

test('validates all schedule variants and describes them in calendar order', () => {
  expect(
    validSchedules.map((schedule) => formatHabitSchedule(habitScheduleSchema.parse(schedule)))
  ).toEqual([
    'Every day',
    'Every Monday, Wednesday and Friday',
    '3 days per week',
    'On the 1st, 15th and 31st of every month',
    '15 days per month',
  ]);
});

const invalidSchedules = [
  {},
  {goalPeriod: 'yearly', frequencyType: 'every_day'},
  {goalPeriod: 'daily', frequencyType: 'flexible', targetDays: 1},
  {goalPeriod: 'daily', frequencyType: 'every_day', targetDays: 1},
  ...[[], [1, 1], [0], [8], [1.5]].map((daysOfWeek) => ({
    goalPeriod: 'weekly',
    frequencyType: 'specific_days',
    daysOfWeek,
  })),
  ...[[], [15, 15], [0], [32], [1.5]].map((daysOfMonth) => ({
    goalPeriod: 'monthly',
    frequencyType: 'specific_days',
    daysOfMonth,
  })),
  ...[0, 8, -2, 2.5].map((targetDays) => ({
    goalPeriod: 'weekly',
    frequencyType: 'flexible',
    targetDays,
  })),
  ...[0, 32, -2, 2.5].map((targetDays) => ({
    goalPeriod: 'monthly',
    frequencyType: 'flexible',
    targetDays,
  })),
];

test('rejects empty, duplicate, invalid and incompatible values', () => {
  for (const schedule of invalidSchedules) {
    expect(habitScheduleSchema.safeParse(schedule).success, JSON.stringify(schedule)).toBe(false);
  }
});

test('repository validates writes and reloads exact variants, retaining IDs on edit', async () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };

  expect(readHabits(storage)).toEqual([]);
  for (const [index, schedule] of validSchedules.entries()) {
    await saveHabit(storage, {name: `Habit ${index}`, schedule});
  }
  const saved = readHabits(storage);
  expect(saved.map(({schedule}) => schedule)).toEqual(validSchedules);
  const first = saved[0];
  if (!first) throw new Error('Expected a saved habit.');
  await saveHabit(storage, {name: 'Edited', schedule: validSchedules[2]}, first.id);
  expect(readHabits(storage)[0]).toEqual({
    id: first.id,
    name: 'Edited',
    schedule: validSchedules[2],
  });
  const stored = storage.getItem(habitsStorageKey);
  await expect(
    saveHabit(storage, {name: 'Invalid', schedule: invalidSchedules[3]})
  ).rejects.toThrow();
  expect(storage.getItem(habitsStorageKey)).toBe(stored);
  storage.setItem(habitsStorageKey, '{broken');
  expect(() => readHabits(storage)).toThrow('Your stored data has been preserved');
  await expect(saveHabit(storage, {name: 'Valid', schedule: dailySchedule})).rejects.toThrow();
  expect(storage.getItem(habitsStorageKey)).toBe('{broken');
});

test('weekly progress uses Monday through Sunday and counts eligible dates once', () => {
  const dates = [
    '2023-12-31',
    '2024-01-01',
    '2024-01-01',
    '2024-01-02',
    '2024-01-07',
    '2024-01-08',
  ];
  const specific = habitScheduleSchema.parse({
    goalPeriod: 'weekly',
    frequencyType: 'specific_days',
    daysOfWeek: [1, 7],
  });
  const flexible = habitScheduleSchema.parse(validSchedules[2]);
  expect(isHabitScheduledOn(specific, '2024-01-01')).toBe(true);
  expect(isHabitScheduledOn(specific, '2024-01-02')).toBe(false);
  expect(getHabitPeriodProgress(specific, '2024-01-07', dates)).toEqual({
    completedDays: 2,
    targetDays: 2,
    achieved: true,
  });
  expect(getHabitPeriodProgress(flexible, '2024-01-01', dates)).toEqual({
    completedDays: 3,
    targetDays: 3,
    achieved: true,
  });
  expect(getHabitPeriodProgress(flexible, '2024-01-08', dates)).toEqual({
    completedDays: 1,
    targetDays: 3,
    achieved: false,
  });
  expect(getHabitPeriodProgress(dailySchedule, '2024-01-01', dates)).toEqual({
    completedDays: 1,
    targetDays: 1,
    achieved: true,
  });
});

test('monthly progress skips unavailable dates and caps flexible goals by calendar month', () => {
  const specific = habitScheduleSchema.parse({
    goalPeriod: 'monthly',
    frequencyType: 'specific_days',
    daysOfMonth: [31],
  });
  const flexible = habitScheduleSchema.parse({
    goalPeriod: 'monthly',
    frequencyType: 'flexible',
    targetDays: 31,
  });
  for (const [date, days] of [
    ['2023-02-28', 28],
    ['2024-02-29', 29],
    ['2024-04-30', 30],
    ['2024-05-31', 31],
  ] satisfies [string, number][]) {
    const completions = ['2024-04-30', '2024-05-01', '2024-05-31', '2024-05-31', '2024-06-01'];
    expect(getHabitPeriodProgress(flexible, date, completions).targetDays).toBe(days);
    expect(isHabitScheduledOn(specific, date)).toBe(days === 31);
    expect(getHabitPeriodProgress(specific, date, completions)).toEqual({
      completedDays: days === 31 ? 1 : 0,
      targetDays: days === 31 ? 1 : 0,
      achieved: days === 31,
    });
  }
  const allFebruary = Array.from(
    {length: 29},
    (_, index) => `2024-02-${String(index + 1).padStart(2, '0')}`
  );
  expect(getHabitPeriodProgress(flexible, '2024-02-01', [...allFebruary, '2024-03-01'])).toEqual({
    completedDays: 29,
    targetDays: 29,
    achieved: true,
  });
  expect(isHabitScheduledOn(dailySchedule, '2023-02-29')).toBe(false);
  expect(() => getHabitPeriodProgress(flexible, '2024-04-31', [])).toThrow(RangeError);
});
