import {type Ref, useId} from 'react';

import CheckIcon from '@/components/atoms/icons/CheckIcon';
import {COLOR_SWATCH_SIZE} from '@/features/habits/constants/habit-color.styles';
import type {IHabitColorOption} from '@/features/habits/types';
import {isDarkColor} from '@/features/habits/utils/habit-color';

const ColorSwatchGroup = ({
  colors,
  value,
  onChange,
  size,
  inputRef,
}: {
  colors: IHabitColorOption[];
  value: string;
  onChange: (value: string) => void;
  size: keyof typeof COLOR_SWATCH_SIZE;
  inputRef?: Ref<HTMLInputElement>;
}) => {
  const name = useId();
  const {hitArea, swatch} = COLOR_SWATCH_SIZE[size];
  const refIndex = Math.max(
    0,
    colors.findIndex((color) => color.value === value)
  );

  return colors.map((color, index) => {
    const isDark = isDarkColor(color.value);

    return (
      <label
        key={color.value}
        className={`group grid cursor-pointer place-items-center has-disabled:cursor-not-allowed ${hitArea}`}
        style={{color: color.value}}
      >
        <input
          ref={index === refIndex ? inputRef : undefined}
          type="radio"
          name={name}
          value={color.value}
          checked={color.value === value}
          onChange={() => onChange(color.value)}
          aria-label={color.label}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`col-start-1 row-start-1 rounded-full bg-current transition-transform group-hover:scale-105 group-active:scale-95 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-checked:ring-offset-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-secondary ${isDark ? 'border border-white/25' : ''} ${swatch}`}
        />
        <CheckIcon
          className={`col-start-1 row-start-1 hidden size-4 peer-checked:block ${isDark ? 'text-text-primary' : 'text-background'}`}
          strokeWidth={3}
        />
      </label>
    );
  });
};

export default ColorSwatchGroup;
