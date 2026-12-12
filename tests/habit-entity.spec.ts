import {expect, test} from '@playwright/test';

import {habitSchema} from '@/features/habits/schemas/habit.schema';
import {dailySchedule} from '@/features/habits/schemas/habit-schedule.schema';

const habit = {id: '1', name: 'Read', color: '#5dade2', schedule: dailySchedule};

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
