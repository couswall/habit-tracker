import {
  dailySchedule,
  HABIT_FREQUENCY,
  HABIT_PERIOD,
  type HabitSchedule,
} from '@/features/habits/schemas/habit-schedule.schema';

export const defaultSchedule = (period: HabitSchedule['goalPeriod']): HabitSchedule => {
  if (period === HABIT_PERIOD.WEEKLY) {
    return {
      goalPeriod: HABIT_PERIOD.WEEKLY,
      frequencyType: HABIT_FREQUENCY.SPECIFIC_DAYS,
      daysOfWeek: [],
    };
  }
  if (period === HABIT_PERIOD.MONTHLY) {
    return {
      goalPeriod: HABIT_PERIOD.MONTHLY,
      frequencyType: HABIT_FREQUENCY.SPECIFIC_DAYS,
      daysOfMonth: [],
    };
  }
  return dailySchedule;
};
