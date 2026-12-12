'use client';

import {useRef} from 'react';

import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import ColorSwatchGroup from '@/features/habits/presentation/components/HabitColorField/ColorSwatchGroup';
import {
  DEFAULT_HABIT_COLOR,
  HABIT_COLOR_CATALOGUE,
} from '@/features/habits/presentation/constants/habit-color.catalogue';

const HabitColorPicker = ({
  value,
  onChange,
  onClose,
}: {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}) => {
  const focusRef = useRef<HTMLInputElement>(null);
  // Focus the checked colour, or the first one when the value is a custom colour.
  const focusIndex = Math.max(
    0,
    HABIT_COLOR_CATALOGUE.findIndex((color) => color.value === value)
  );

  return (
    <ResponsivePopover
      title="Choose colour"
      closeLabel="Close colour picker"
      popoverClassName="left-0 w-64 rounded-2xl p-3.5"
      showPopoverHeader
      initialFocusRef={focusRef}
      onClose={onClose}
    >
      <fieldset className="min-w-0">
        <legend className="sr-only">Colour catalogue</legend>
        <div className="grid grid-cols-5 justify-items-center gap-2 sm:gap-1">
          <ColorSwatchGroup
            colors={HABIT_COLOR_CATALOGUE}
            value={value}
            onChange={onChange}
            size="catalogue"
            inputRef={focusRef}
            inputRefIndex={focusIndex}
          />
        </div>
      </fieldset>
      <div className="mt-3 flex justify-center border-border-light sm:mt-2.5 sm:justify-start sm:border-t sm:pt-2">
        <button
          type="button"
          className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-secondary sm:w-full sm:rounded-lg sm:px-2 sm:py-1.5 sm:text-left sm:text-xs sm:hover:bg-surface"
          onClick={() => onChange(DEFAULT_HABIT_COLOR)}
        >
          Reset colour
        </button>
      </div>
    </ResponsivePopover>
  );
};

export default HabitColorPicker;
