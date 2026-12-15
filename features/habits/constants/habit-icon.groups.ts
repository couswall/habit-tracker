import {HABIT_EMOJI_CATEGORIES} from '@/features/habits/constants/habit-emoji.catalogue';
import {
  HABIT_ICON_CATEGORIES,
  HABIT_ICON_TYPE,
} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitIconType} from '@/features/habits/schemas/habit-icon.schema';
import type {IHabitIconGroup} from '@/features/habits/types';
import {toHabitIconOption} from '@/features/habits/utils/habit-icon';

export const HABIT_ICON_GROUPS: Record<HabitIconType, IHabitIconGroup[]> = {
  [HABIT_ICON_TYPE.ICON]: HABIT_ICON_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    options: category.icons.map(({name, label}) =>
      toHabitIconOption({type: HABIT_ICON_TYPE.ICON, name}, label, name, category.label)
    ),
  })),
  [HABIT_ICON_TYPE.EMOJI]: HABIT_EMOJI_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    options: category.emojis.map(({value, label}) =>
      toHabitIconOption({type: HABIT_ICON_TYPE.EMOJI, value}, label, category.label)
    ),
  })),
};

export const HABIT_ICON_LABELS = new Map(
  Object.values(HABIT_ICON_GROUPS)
    .flat()
    .flatMap(({options}) => options)
    .map(({key, label}) => [key, label])
);
