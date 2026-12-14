import {HABIT_EMOJI_CATEGORIES} from '@/features/habits/constants/habit-emoji.catalogue';
import {
  HABIT_ICON_CATEGORIES,
  HABIT_ICON_TYPE,
} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';

export interface HabitIconOption {
  icon: HabitIcon;
  key: string;
  label: string;
  // Lowercase text that a search matches against.
  keywords: string;
}

export interface HabitIconGroup {
  id: string;
  label: string;
  options: HabitIconOption[];
}

// Identifies an icon across both types, for comparisons and React keys.
export const habitIconKey = (icon: HabitIcon) =>
  icon.type === HABIT_ICON_TYPE.ICON ? `icon:${icon.name}` : `emoji:${icon.value}`;

const option = (icon: HabitIcon, label: string, ...keywords: string[]): HabitIconOption => ({
  icon,
  key: habitIconKey(icon),
  label,
  keywords: [label, ...keywords].join(' ').toLowerCase(),
});

// Both catalogues in one shape, so the picker treats its two tabs alike.
export const HABIT_ICON_GROUPS: Record<HabitIconType, HabitIconGroup[]> = {
  [HABIT_ICON_TYPE.ICON]: HABIT_ICON_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    options: category.icons.map(({name, label}) =>
      option({type: HABIT_ICON_TYPE.ICON, name}, label, name, category.label)
    ),
  })),
  [HABIT_ICON_TYPE.EMOJI]: HABIT_EMOJI_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    options: category.emojis.map(({value, label}) =>
      option({type: HABIT_ICON_TYPE.EMOJI, value}, label, category.label)
    ),
  })),
};

const labels = new Map(
  Object.values(HABIT_ICON_GROUPS)
    .flat()
    .flatMap(({options}) => options)
    .map(({key, label}) => [key, label])
);

// Every catalogue icon has a label; only a typed or pasted emoji falls back.
export const habitIconLabel = (icon: HabitIcon) => labels.get(habitIconKey(icon)) ?? 'Custom emoji';

// Case-insensitive match of every word in the query, so "check c" finds "Check circle".
export const matchesSearch = (query: string, keywords: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => keywords.includes(word));
