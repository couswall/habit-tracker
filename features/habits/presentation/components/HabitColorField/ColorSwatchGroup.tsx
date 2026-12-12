import {type Ref, useId} from 'react';

import CheckIcon from '@/components/atoms/icons/CheckIcon';
import type {HabitColorOption} from '@/features/habits/presentation/constants/habit-color.catalogue';

// The hit area can be larger than the visible swatch.
const sizes = {
  inline: {hitArea: 'size-8', swatch: 'size-8'},
  catalogue: {hitArea: 'size-11 sm:size-10', swatch: 'size-8 sm:size-7'},
};

// Colour radios sharing one name. The caller supplies the surrounding fieldset and layout.
const ColorSwatchGroup = ({
  colors,
  value,
  onChange,
  size,
  inputRef,
  inputRefIndex = 0,
}: {
  colors: HabitColorOption[];
  value: string;
  onChange: (value: string) => void;
  size: keyof typeof sizes;
  inputRef?: Ref<HTMLInputElement>;
  inputRefIndex?: number;
}) => {
  const name = useId();
  const {hitArea, swatch} = sizes[size];

  return colors.map((color, index) => (
    <label
      key={color.value}
      className={`group grid cursor-pointer place-items-center has-disabled:cursor-not-allowed ${hitArea}`}
      style={{color: color.value}}
    >
      <input
        ref={index === inputRefIndex ? inputRef : undefined}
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
        className={`col-start-1 row-start-1 rounded-full bg-current transition-transform group-hover:scale-105 group-active:scale-95 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-checked:ring-offset-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-secondary ${swatch}`}
      />
      <CheckIcon
        className="col-start-1 row-start-1 hidden size-4 text-background peer-checked:block"
        strokeWidth={3}
      />
    </label>
  ));
};

export default ColorSwatchGroup;
