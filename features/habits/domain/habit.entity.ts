import {z} from 'zod';

import {habitScheduleSchema} from '@/features/habits/domain/habit.schedule';

const habitDraftSchema = z.strictObject({
  name: z.string().trim().min(1, 'Enter a habit name.'),
  description: z.string().trim().optional(),
  schedule: habitScheduleSchema,
});

export const habitSchema = habitDraftSchema.extend({id: z.string().min(1)});
export const habitWriteSchema = habitDraftSchema.extend({
  description: habitDraftSchema.shape.description.unwrap().nullable(),
});

export type Habit = z.infer<typeof habitSchema>;
export type HabitWrite = z.infer<typeof habitWriteSchema>;
