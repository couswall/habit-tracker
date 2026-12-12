'use client';

import {useState} from 'react';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PlusIcon from '@/components/atoms/icons/PlusIcon';
import type {HabitWrite} from '@/features/habits/domain/habit.entity';
import ColorSwatchGroup from '@/features/habits/presentation/components/HabitColorField/ColorSwatchGroup';
import HabitColorPicker from '@/features/habits/presentation/components/HabitColorField/HabitColorPicker';
import {inlineHabitColors} from '@/features/habits/presentation/constants/habit-color.catalogue';
import type {HabitFormInput} from '@/features/habits/presentation/validation/habit-form.schema';

const HabitColorField = ({
  control,
  disabled,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
}) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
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
          size="small-round-icon"
          aria-label="More colours"
          aria-haspopup="dialog"
          aria-expanded={isPickerOpen}
          onClick={() => setIsPickerOpen(true)}
        >
          <PlusIcon className="size-4.5" />
        </Button>
      </div>
      {isPickerOpen && (
        <HabitColorPicker
          value={field.value}
          onChange={field.onChange}
          onClose={() => setIsPickerOpen(false)}
        />
      )}
    </fieldset>
  );
};

export default HabitColorField;
