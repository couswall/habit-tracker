import {
  HABIT_COLOR_CATALOGUE,
  QUICK_HABIT_COLORS,
} from '@/features/habits/constants/habit-color.catalogue';
import {DARK_LUMINANCE_THRESHOLD} from '@/features/habits/constants/habit-color.styles';
import {habitColorSchema} from '@/features/habits/schemas/habit.schema';
import type {IHabitColorOption} from '@/features/habits/types';

export const parseHexColor = (text: string) => {
  const trimmed = text.trim();
  const result = habitColorSchema.safeParse(trimmed.startsWith('#') ? trimmed : `#${trimmed}`);
  return result.success ? result.data : undefined;
};

const findHabitColor = (value: string): IHabitColorOption =>
  HABIT_COLOR_CATALOGUE.find((color) => color.value === value) ?? {value, label: 'Custom colour'};

export const inlineHabitColors = (value: string): IHabitColorOption[] =>
  QUICK_HABIT_COLORS.some((color) => color.value === value)
    ? QUICK_HABIT_COLORS
    : [...QUICK_HABIT_COLORS, findHabitColor(value)];

const linearChannel = (hex: string, start: number) => {
  const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};

const relativeLuminance = (hex: string) =>
  0.2126 * linearChannel(hex, 1) + 0.7152 * linearChannel(hex, 3) + 0.0722 * linearChannel(hex, 5);

export const isDarkColor = (hex: string) => relativeLuminance(hex) < DARK_LUMINANCE_THRESHOLD;
