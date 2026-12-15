import {HABIT_PERIOD_LABEL} from '@/features/habits/constants/habit-schedule.labels';
import {
  HABIT_PERIOD,
  MAX_DAYS_PER_MONTH,
  weekdayOptions,
} from '@/features/habits/schemas/habit-schedule.schema';

export const HABIT_PERIOD_OPTIONS = Object.values(HABIT_PERIOD).map((value) => ({
  value,
  label: HABIT_PERIOD_LABEL[value],
}));

export const WEEKDAY_PICKER_OPTIONS = weekdayOptions.map(({value, short, name}) => ({
  value,
  label: short,
  accessibleLabel: name,
}));

export const MONTH_DAY_PICKER_OPTIONS = Array.from({length: MAX_DAYS_PER_MONTH}, (_, index) => ({
  value: index + 1,
  label: String(index + 1),
  accessibleLabel: `Day ${index + 1}`,
}));
