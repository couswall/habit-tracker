'use client';

import {useEffect, useRef} from 'react';

import ChevronRightIcon from '@/components/atoms/icons/ChevronRightIcon';
import ColorSwatchGroup from '@/features/habits/presentation/components/HabitForm/HabitColorField/ColorSwatchGroup';
import {
  DEFAULT_HABIT_COLOR,
  HABIT_COLOR_CATALOGUE,
} from '@/features/habits/presentation/constants/habit-color.catalogue';

// A colour wheel that marks the entry to the custom colour step.
const colorWheelStyle = {
  background: 'conic-gradient(#F87171, #E5A05B, #E4D477, #81C995, #5DADE2, #BE93D4, #F87171)',
};

// The catalogue step of the colour picker. It focuses the checked colour whenever it
// mounts: when the picker opens, when the custom step goes back, and on a layout switch.
const ColorCatalogue = ({
  value,
  onChange,
  onCustom,
}: {
  value: string;
  onChange: (value: string) => void;
  onCustom: () => void;
}) => {
  const swatchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    swatchRef.current?.focus();
  }, []);

  return (
    <>
      <fieldset className="min-w-0">
        <legend className="sr-only">Colour catalogue</legend>
        <div className="grid grid-cols-5 justify-items-center gap-2 sm:gap-1">
          <ColorSwatchGroup
            colors={HABIT_COLOR_CATALOGUE}
            value={value}
            onChange={onChange}
            size="catalogue"
            inputRef={swatchRef}
          />
        </div>
      </fieldset>
      {/* A card above a centred Reset on phones, a two-row menu in the popover. */}
      <div className="mt-4 flex flex-col items-center gap-3 border-border-light sm:mt-3 sm:items-stretch sm:gap-1 sm:border-t sm:pt-2.5">
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-xl border border-border-light bg-surface px-3.5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-white/20 focus-visible:outline-2 focus-visible:outline-secondary sm:rounded-lg sm:border-transparent sm:bg-transparent sm:px-2 sm:py-1.5 sm:text-xs sm:hover:border-transparent sm:hover:bg-surface"
          onClick={onCustom}
        >
          <span className="flex items-center gap-3 sm:gap-2.5">
            <span
              aria-hidden="true"
              className="size-6 shrink-0 rounded-full sm:size-4"
              style={colorWheelStyle}
            />
            Custom colour
          </span>
          <ChevronRightIcon className="size-4.5 text-text-secondary sm:size-4" />
        </button>
        <button
          type="button"
          className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-secondary sm:w-full sm:rounded-lg sm:px-2 sm:py-1.5 sm:text-left sm:text-xs sm:hover:bg-surface"
          onClick={() => onChange(DEFAULT_HABIT_COLOR)}
        >
          Reset colour
        </button>
      </div>
    </>
  );
};

export default ColorCatalogue;
