import {HABIT_ICON_GROUPS, HABIT_ICON_LABELS} from '@/features/habits/constants/habit-icon.groups';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';
import {habitIconKey} from '@/features/habits/utils/habit-icon';

export const habitIconLabel = (icon: HabitIcon) =>
  HABIT_ICON_LABELS.get(habitIconKey(icon)) ?? 'Custom emoji';

export const initialIconCategory = (type: HabitIconType, value: HabitIcon) => {
  const groups = HABIT_ICON_GROUPS[type];
  const key = habitIconKey(value);
  return (groups.find(({options}) => options.some((option) => option.key === key)) ?? groups[0])
    ?.id;
};
