import {z} from 'zod';

import {habitIconSchema} from '@/features/habits/schemas/habit-icon.schema';
import {habitScheduleSchema} from '@/features/habits/schemas/habit-schedule.schema';

// "#" plus six hex digits.
export const HABIT_COLOR_LENGTH = 7;

// Stored as uppercase hex so colours can be compared with plain equality.
export const habitColorSchema = z
  .string()
  .regex(/^#[0-9A-F]{6}$/i, 'Choose a valid colour.')
  .toUpperCase();

const habitDraftSchema = z.strictObject({
  name: z.string().trim().min(1, 'Enter a habit name.'),
  description: z.string().trim().optional(),
  color: habitColorSchema,
  icon: habitIconSchema,
  schedule: habitScheduleSchema,
  // A paused habit keeps its progress but leaves regular tracking.
  isActive: z.boolean(),
});

export const habitSchema = habitDraftSchema.extend({id: z.string().min(1)});
export const habitWriteSchema = habitDraftSchema.extend({
  description: habitDraftSchema.shape.description.unwrap().nullable(),
});

export type Habit = z.infer<typeof habitSchema>;
export type HabitWrite = z.infer<typeof habitWriteSchema>;
