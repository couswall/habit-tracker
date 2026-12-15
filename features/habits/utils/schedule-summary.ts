import type {ScheduleInput} from '@/features/habits/schemas/habit-form.schema';
import {
  formatHabitSchedule,
  HABIT_FREQUENCY,
  habitScheduleSchema,
} from '@/features/habits/schemas/habit-schedule.schema';

// The schedule sentence for a form draft, or a hint while the draft is still incomplete.
export const describeScheduleInput = (schedule: ScheduleInput) => {
  const result = habitScheduleSchema.safeParse(schedule);
  if (result.success) return {text: formatHabitSchedule(result.data), isComplete: true};

  return {
    text: schedule.frequencyType === HABIT_FREQUENCY.FLEXIBLE ? 'Enter a target' : 'Select days',
    isComplete: false,
  };
};
