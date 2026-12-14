'use client';

import {useState} from 'react';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PencilIcon from '@/components/atoms/icons/PencilIcon';
import HabitIconPicker from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/HabitIconPicker';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import {habitIconLabel} from '@/features/habits/utils/habit-icon';

// The icon button beside the habit name. The picker anchors below it.
const HabitIconField = ({
  control,
  disabled,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
}) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const {
    field: {ref, value, onChange},
  } = useController({name: 'icon', control});

  return (
    <div className="relative shrink-0">
      <Button
        ref={ref}
        type="button"
        variant="outline"
        size="icon"
        disabled={disabled}
        aria-label={`Change icon, ${habitIconLabel(value)}`}
        aria-haspopup="dialog"
        aria-expanded={isPickerOpen}
        className="relative bg-surface-inset"
        onClick={() => setIsPickerOpen(true)}
      >
        <HabitIconGlyph icon={value} size="large" />
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border border-border-light bg-surface text-text-secondary shadow-sm"
        >
          <PencilIcon className="size-3" />
        </span>
      </Button>
      {isPickerOpen && (
        <HabitIconPicker value={value} onApply={onChange} onClose={() => setIsPickerOpen(false)} />
      )}
    </div>
  );
};

export default HabitIconField;
