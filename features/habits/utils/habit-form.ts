import {NEW_HABIT_DEFAULTS} from '@/features/habits/constants/habit-form.defaults';
import type {Habit} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';

// The id stays out because the form schema is strict.
export const habitFormDefaults = (habit: Habit | undefined): HabitFormInput =>
  habit
    ? {
        name: habit.name,
        description: habit.description ?? '',
        color: habit.color,
        icon: habit.icon,
        schedule: habit.schedule,
        isActive: habit.isActive,
      }
    : NEW_HABIT_DEFAULTS;
