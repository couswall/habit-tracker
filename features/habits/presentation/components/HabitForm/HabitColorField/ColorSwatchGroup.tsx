import {type Ref, useId} from 'react';

import CheckIcon from '@/components/atoms/icons/CheckIcon';
import type {HabitColorOption} from '@/features/habits/presentation/constants/habit-color.catalogue';

// The hit area can be larger than the visible swatch.
const sizes = {
  inline: {hitArea: 'size-8', swatch: 'size-8'},
  catalogue: {hitArea: 'size-11 sm:size-10', swatch: 'size-8 sm:size-7'},
};

// Colour radios sharing one name. The caller supplies the surrounding fieldset and layout.
// inputRef goes to the radio that takes focus: the checked one, or the first.
const ColorSwatchGroup = ({
  colors,
  value,
  onChange,
  size,
  inputRef,
}: {
  colors: HabitColorOption[];
  value: string;
  onChange: (value: string) => void;
  size: keyof typeof sizes;
  inputRef?: Ref<HTMLInputElement>;
}) => {
  const name = useId();
  const {hitArea, swatch} = sizes[size];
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

// WCAG relative luminance. Below this a light checkmark contrasts better than the dark
// background colour, and the swatch needs an edge to stand out from the dark page.
const DARK_LUMINANCE_THRESHOLD = 0.2;

const linearChannel = (hex: string, start: number) => {
  const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};

const isDarkColor = (hex: string) =>
  0.2126 * linearChannel(hex, 1) + 0.7152 * linearChannel(hex, 3) + 0.0722 * linearChannel(hex, 5) <
  DARK_LUMINANCE_THRESHOLD;

export default ColorSwatchGroup;
