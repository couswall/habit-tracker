import {z} from 'zod';

import {habitWriteSchema} from '@/features/habits/schemas/habit.schema';
import {
  type HABIT_FREQUENCY,
  type HabitSchedule,
  habitScheduleSchema,
} from '@/features/habits/schemas/habit-schedule.schema';

type FlexibleSchedule = Extract<HabitSchedule, {frequencyType: typeof HABIT_FREQUENCY.FLEXIBLE}>;

export type ScheduleInput =
  | Exclude<HabitSchedule, FlexibleSchedule>
  | (Omit<FlexibleSchedule, 'targetDays'> & {targetDays: number | null});

export const habitFormSchema = habitWriteSchema.extend({
  description: z
    .string()
    .trim()
    .transform((value) => value || null),
  schedule: z.transform((value: ScheduleInput, context): HabitSchedule => {
    const result = habitScheduleSchema.safeParse(value);
    if (result.success) return result.data;

    context.issues.push({
      code: 'custom',
      input: value,
      message: result.error.issues[0]?.message ?? 'Choose a valid schedule.',
    });
    return z.NEVER;
  }),
});

export type HabitFormInput = z.input<typeof habitFormSchema>;
