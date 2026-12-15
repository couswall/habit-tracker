import {HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitIconType} from '@/features/habits/schemas/habit-icon.schema';

export const HABIT_ICON_TYPE_OPTIONS = [
  {value: HABIT_ICON_TYPE.ICON, label: 'Icons'},
  {value: HABIT_ICON_TYPE.EMOJI, label: 'Emojis'},
] as const;

export const ALL_ICONS_FILTER = {id: 'all', label: 'All'};

export const HABIT_ICON_TAB = {
  [HABIT_ICON_TYPE.ICON]: {
    search: 'Search icons',
    categories: 'Icon categories',
    noMatch: 'No icons match',
    hasAllFilter: true,
  },
  [HABIT_ICON_TYPE.EMOJI]: {
    search: 'Search emojis',
    categories: 'Emoji categories',
    noMatch: 'No emojis match',
    hasAllFilter: false,
  },
} satisfies Record<HabitIconType, unknown>;
