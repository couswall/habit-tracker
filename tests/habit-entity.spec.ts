import {expect, test} from '@playwright/test';

import {
  DEFAULT_HABIT_ICON,
  HABIT_ICON_NAMES,
  HABIT_ICON_TYPE,
} from '@/features/habits/constants/habit-icon.catalogue';
import {habitSchema} from '@/features/habits/schemas/habit.schema';
import {dailySchedule} from '@/features/habits/schemas/habit-schedule.schema';

const habit = {
  id: '1',
  name: 'Read',
  color: '#5dade2',
  icon: DEFAULT_HABIT_ICON,
  schedule: dailySchedule,
  isActive: true,
};

test('accepts six-digit hex colours in any case and normalises them to uppercase', () => {
  for (const color of ['#5dade2', '#5DADE2', '#5DaDe2']) {
    expect(habitSchema.parse({...habit, color}).color).toBe('#5DADE2');
  }
});

test('rejects colours that are not six-digit hex values', () => {
  for (const color of ['5DADE2', '#FFF', '#GGGGGG', 'red', '']) {
    const result = habitSchema.safeParse({...habit, color});

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe('Choose a valid colour.');
  }
});

test('every catalogue icon appears once', () => {
  expect(new Set(HABIT_ICON_NAMES).size).toBe(HABIT_ICON_NAMES.length);
});

test('accepts catalogue icons and rejects unknown icon names', () => {
  for (const name of ['book-open', 'check-circle', 'chart-no-axes-column']) {
    expect(
      habitSchema.safeParse({...habit, icon: {type: HABIT_ICON_TYPE.ICON, name}}).success
    ).toBe(true);
  }
  for (const name of ['menu_book', 'BookOpen', '']) {
    expect(
      habitSchema.safeParse({...habit, icon: {type: HABIT_ICON_TYPE.ICON, name}}).success
    ).toBe(false);
  }
});

test('accepts a single emoji, including joined sequences, flags and keycaps', () => {
  for (const value of ['📚', '❤️', '🏳️‍🌈', '👩🏽‍💻', '🇲🇽', '1️⃣', ' 🧘 ']) {
    const result = habitSchema.safeParse({...habit, icon: {type: HABIT_ICON_TYPE.EMOJI, value}});

    expect(result.success).toBe(true);
    expect(result.data?.icon).toEqual({type: HABIT_ICON_TYPE.EMOJI, value: value.trim()});
  }
});

test('rejects text, several emojis and empty values as an emoji icon', () => {
  for (const value of ['a', '1', 'ab', '📚📖', '📚a', '', ' ']) {
    const result = habitSchema.safeParse({...habit, icon: {type: HABIT_ICON_TYPE.EMOJI, value}});

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe('Enter a single emoji.');
  }
});
