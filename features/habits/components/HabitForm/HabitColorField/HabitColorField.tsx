'use client';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PlusIcon from '@/components/atoms/icons/PlusIcon';
import ColorSwatchGroup from '@/features/habits/components/HabitForm/HabitColorField/ColorSwatchGroup';
import HabitColorPicker from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/HabitColorPicker';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import type {IFieldEditorSlot} from '@/features/habits/types';
import {inlineHabitColors} from '@/features/habits/utils/habit-color';

const HabitColorField = ({
  control,
  disabled,
  slot,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
  slot: IFieldEditorSlot;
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
      {slot.isOpen && (
        <HabitColorPicker value={field.value} onChange={field.onChange} slot={slot} />
      )}
    </fieldset>
  );
};

export default HabitColorField;
