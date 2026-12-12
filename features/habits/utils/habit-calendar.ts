import {
  DAYS_PER_WEEK,
  HABIT_FREQUENCY,
  HABIT_PERIOD,
  type HabitSchedule,
} from '@/features/habits/schemas/habit-schedule.schema';

const dayInMilliseconds = 86_400_000;

// UTC is used as a calendar arithmetic carrier. Inputs represent local dates, not instants.
const parseCalendarDate = (value: string): Date | undefined => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
    ? date
    : undefined;
};

const isoWeekday = (date: Date): number => {
  return date.getUTCDay() || DAYS_PER_WEEK;
};

const isEligible = (schedule: HabitSchedule, date: Date): boolean => {
  if (schedule.frequencyType !== HABIT_FREQUENCY.SPECIFIC_DAYS) return true;
  if (schedule.goalPeriod === HABIT_PERIOD.WEEKLY) {
    const weekday = isoWeekday(date);
    return schedule.daysOfWeek.some((day) => day === weekday);
  }
  return schedule.daysOfMonth.includes(date.getUTCDate());
};

export const isHabitScheduledOn = (schedule: HabitSchedule, date: string): boolean => {
  const parsed = parseCalendarDate(date);
  return parsed !== undefined && isEligible(schedule, parsed);
};

const periodBounds = (schedule: HabitSchedule, date: Date): [number, number] => {
  const start = new Date(date);
  if (schedule.goalPeriod === HABIT_PERIOD.DAILY)
    return [start.getTime(), start.getTime() + dayInMilliseconds];

  if (schedule.goalPeriod === HABIT_PERIOD.WEEKLY) {
    start.setUTCDate(start.getUTCDate() - isoWeekday(start) + 1);
    return [start.getTime(), start.getTime() + DAYS_PER_WEEK * dayInMilliseconds];
  }

  start.setUTCDate(1);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);
  return [start.getTime(), end.getTime()];
};

export const getHabitPeriodProgress = (
  schedule: HabitSchedule,
  referenceDate: string,
  completionDates: readonly string[]
): {completedDays: number; targetDays: number; achieved: boolean} => {
  const reference = parseCalendarDate(referenceDate);
  if (reference === undefined) throw new RangeError('Expected a valid calendar date (YYYY-MM-DD).');
  const [start, end] = periodBounds(schedule, reference);
  const periodDays = (end - start) / dayInMilliseconds;
  const completedDays = new Set(
    completionDates.filter((value) => {
      const date = parseCalendarDate(value);
      if (date === undefined) return false;
      const timestamp = date.getTime();
      return timestamp >= start && timestamp < end && isEligible(schedule, date);
    })
  ).size;

  let targetDays = 1;
  if (schedule.frequencyType === HABIT_FREQUENCY.FLEXIBLE) {
    targetDays = Math.min(schedule.targetDays, periodDays);
  } else if (schedule.frequencyType === HABIT_FREQUENCY.SPECIFIC_DAYS) {
    targetDays =
      schedule.goalPeriod === HABIT_PERIOD.WEEKLY
        ? schedule.daysOfWeek.length
        : schedule.daysOfMonth.filter((day) => day <= periodDays).length;
  }

  return {completedDays, targetDays, achieved: targetDays > 0 && completedDays >= targetDays};
};
