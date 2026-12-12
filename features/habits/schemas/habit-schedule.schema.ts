import {z} from 'zod';

export const HABIT_PERIOD = {DAILY: 'daily', WEEKLY: 'weekly', MONTHLY: 'monthly'} as const;
export const HABIT_FREQUENCY = {
  EVERY_DAY: 'every_day',
  SPECIFIC_DAYS: 'specific_days',
  FLEXIBLE: 'flexible',
} as const;

export const MIN_SCHEDULE_DAY = 1;
export const DAYS_PER_WEEK = 7;
export const MAX_DAYS_PER_MONTH = 31;

const weekdays = z.union([
  z.literal(MIN_SCHEDULE_DAY),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(DAYS_PER_WEEK),
]);

export type Weekday = z.infer<typeof weekdays>;

const uniqueDays = <DaySchema extends z.ZodType<number, number>>(
  day: DaySchema,
  emptyMessage: string
) => {
  return z
    .array(day)
    .min(1, emptyMessage)
    .refine((days) => new Set(days).size === days.length, 'Choose each day only once.');
};

const target = (max: number) => {
  const message = `Enter a whole number from ${MIN_SCHEDULE_DAY} to ${max}.`;
  return z.number(message).int(message).min(MIN_SCHEDULE_DAY, message).max(max, message);
};

export const habitScheduleSchema = z.discriminatedUnion('goalPeriod', [
  z.strictObject({
    goalPeriod: z.literal(HABIT_PERIOD.DAILY),
    frequencyType: z.literal(HABIT_FREQUENCY.EVERY_DAY),
  }),
  z.discriminatedUnion('frequencyType', [
    z.strictObject({
      goalPeriod: z.literal(HABIT_PERIOD.WEEKLY),
      frequencyType: z.literal(HABIT_FREQUENCY.SPECIFIC_DAYS),
      daysOfWeek: uniqueDays(weekdays, 'Select at least one weekday.'),
    }),
    z.strictObject({
      goalPeriod: z.literal(HABIT_PERIOD.WEEKLY),
      frequencyType: z.literal(HABIT_FREQUENCY.FLEXIBLE),
      targetDays: target(DAYS_PER_WEEK),
    }),
  ]),
  z.discriminatedUnion('frequencyType', [
    z.strictObject({
      goalPeriod: z.literal(HABIT_PERIOD.MONTHLY),
      frequencyType: z.literal(HABIT_FREQUENCY.SPECIFIC_DAYS),
      daysOfMonth: uniqueDays(
        z.number().int().min(MIN_SCHEDULE_DAY).max(MAX_DAYS_PER_MONTH),
        'Select at least one day of the month.'
      ),
    }),
    z.strictObject({
      goalPeriod: z.literal(HABIT_PERIOD.MONTHLY),
      frequencyType: z.literal(HABIT_FREQUENCY.FLEXIBLE),
      targetDays: target(MAX_DAYS_PER_MONTH),
    }),
  ]),
]);

export type HabitSchedule = z.infer<typeof habitScheduleSchema>;

export const dailySchedule: HabitSchedule = {
  goalPeriod: HABIT_PERIOD.DAILY,
  frequencyType: HABIT_FREQUENCY.EVERY_DAY,
};

export const weekdayOptions: ReadonlyArray<{value: Weekday; short: string; name: string}> = [
  {value: 1, short: 'Mon', name: 'Monday'},
  {value: 2, short: 'Tue', name: 'Tuesday'},
  {value: 3, short: 'Wed', name: 'Wednesday'},
  {value: 4, short: 'Thu', name: 'Thursday'},
  {value: 5, short: 'Fri', name: 'Friday'},
  {value: 6, short: 'Sat', name: 'Saturday'},
  {value: 7, short: 'Sun', name: 'Sunday'},
];

const list = new Intl.ListFormat('en-GB', {type: 'conjunction'});
const ordinal = new Intl.PluralRules('en', {type: 'ordinal'});
const suffixes: Partial<Record<Intl.LDMLPluralRule, string>> = {one: 'st', two: 'nd', few: 'rd'};

export const formatHabitSchedule = (schedule: HabitSchedule): string => {
  if (schedule.goalPeriod === HABIT_PERIOD.DAILY) return 'Every day';
  if (schedule.frequencyType === HABIT_FREQUENCY.FLEXIBLE) {
    const unit = schedule.goalPeriod === HABIT_PERIOD.WEEKLY ? 'week' : 'month';
    return `${schedule.targetDays} ${schedule.targetDays === 1 ? 'day' : 'days'} per ${unit}`;
  }
  if (schedule.goalPeriod === HABIT_PERIOD.WEEKLY) {
    const names = weekdayOptions.filter(({value}) => schedule.daysOfWeek.includes(value));
    return `Every ${list.format(names.map(({name}) => name))}`;
  }

  const days = [...schedule.daysOfMonth].sort((a, b) => a - b);
  return `On the ${list.format(days.map((day) => `${day}${suffixes[ordinal.select(day)] ?? 'th'}`))} of every month`;
};
