'use client';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PlusIcon from '@/components/atoms/icons/PlusIcon';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import ColorSwatchGroup from '@/features/habits/components/HabitForm/HabitColorField/ColorSwatchGroup';
import HabitColorPicker from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/HabitColorPicker';
import {
  HABIT_COLOR,
  HABIT_COLOR_CATALOGUE,
  type HabitColorOption,
} from '@/features/habits/constants/habit-color.catalogue';
import type {FieldEditorSlot} from '@/features/habits/hooks/useHabitFormEditors';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';

// Shown inline; the rest of the catalogue opens from the + button.
const QUICK_HABIT_COLORS: HabitColorOption[] = [
  HABIT_COLOR.SKY,
  HABIT_COLOR.GREEN,
  HABIT_COLOR.LAVENDER,
  HABIT_COLOR.PEACH,
];

const HabitColorField = ({
  control,
  disabled,
  slot,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
  slot: FieldEditorSlot;
}) => {
  const {field} = useController({name: 'color', control});

  return (
    <fieldset disabled={disabled} className="relative min-w-0 disabled:opacity-60">
      <legend className="form-label">Colour</legend>
      <div className="flex flex-wrap items-center gap-3">
        <ColorSwatchGroup
          colors={inlineHabitColors(field.value)}
          value={field.value}
          onChange={field.onChange}
          size="inline"
          inputRef={field.ref}
        />
        <Button
          type="button"
          variant="outline"
          size="small-icon"
          shape="round"
          aria-label="More colours"
          aria-haspopup="dialog"
          aria-expanded={slot.isActive}
          className={slot.isActive ? 'ring-2 ring-primary/60' : ''}
          onClick={slot.open}
        >
          <PlusIcon className="size-4.5" />
        </Button>
      </div>
      <FieldEditorOutlet slot={slot}>
        {(docked) => (
          <HabitColorPicker
            value={field.value}
            onChange={field.onChange}
            onClose={slot.close}
            docked={docked}
          />
        )}
      </FieldEditorOutlet>
    </fieldset>
  );
};

const findHabitColor = (value: string): HabitColorOption =>
  HABIT_COLOR_CATALOGUE.find((color) => color.value === value) ?? {value, label: 'Custom colour'};

// A colour chosen from the catalogue joins the inline row so the selection stays visible.
const inlineHabitColors = (value: string): HabitColorOption[] =>
  QUICK_HABIT_COLORS.some((color) => color.value === value)
    ? QUICK_HABIT_COLORS
    : [...QUICK_HABIT_COLORS, findHabitColor(value)];

export default HabitColorField;
