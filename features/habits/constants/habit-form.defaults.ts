import {DEFAULT_HABIT_COLOR} from '@/features/habits/constants/habit-color.catalogue';
import {DEFAULT_HABIT_ICON} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import {dailySchedule} from '@/features/habits/schemas/habit-schedule.schema';

export const NEW_HABIT_DEFAULTS: HabitFormInput = {
  name: '',
  description: '',
  color: DEFAULT_HABIT_COLOR,
  icon: DEFAULT_HABIT_ICON,
  schedule: dailySchedule,
  isActive: true,
};
