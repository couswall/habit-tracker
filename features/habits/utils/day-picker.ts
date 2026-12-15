import type {IDayOption} from '@/features/habits/types';

const toggleDay = <T extends number>(selected: T[], day: T): T[] =>
  selected.includes(day)
    ? selected.filter((value) => value !== day)
    : [...selected, day].sort((left, right) => left - right);

export const bindDays = <T extends number>(
  options: readonly IDayOption<T>[],
  selected: T[],
  onChange: (days: T[]) => void
) =>
  options.map((option) => ({
    ...option,
    pressed: selected.includes(option.value),
    toggle: () => onChange(toggleDay(selected, option.value)),
  }));
