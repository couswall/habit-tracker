import {HABIT_PERIOD, type HabitSchedule} from '@/features/habits/schemas/habit-schedule.schema';

export const HABIT_PERIOD_LABEL: Record<HabitSchedule['goalPeriod'], string> = {
  [HABIT_PERIOD.DAILY]: 'Daily',
  [HABIT_PERIOD.WEEKLY]: 'Weekly',
  [HABIT_PERIOD.MONTHLY]: 'Monthly',
};
