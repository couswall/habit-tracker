import {HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';
import type {IHabitIconOption} from '@/features/habits/types';

export const habitIconKey = (icon: HabitIcon) =>
  icon.type === HABIT_ICON_TYPE.ICON ? `icon:${icon.name}` : `emoji:${icon.value}`;

export const toHabitIconOption = (
  icon: HabitIcon,
  label: string,
  ...keywords: string[]
): IHabitIconOption => ({
  icon,
  key: habitIconKey(icon),
  label,
  keywords: [label, ...keywords].join(' ').toLowerCase(),
});

export const matchesSearch = (query: string, keywords: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => keywords.includes(word));
