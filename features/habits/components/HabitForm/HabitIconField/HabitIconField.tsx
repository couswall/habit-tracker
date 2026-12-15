'use client';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PencilIcon from '@/components/atoms/icons/PencilIcon';
import HabitIconPicker from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/HabitIconPicker';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import type {IFieldEditorSlot} from '@/features/habits/types';
import {habitIconLabel} from '@/features/habits/utils/habit-icon-lookup';

const HabitIconField = ({
  control,
  disabled,
  slot,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
  slot: IFieldEditorSlot;
}) => {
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
        aria-expanded={slot.isActive}
        className={`relative bg-surface-inset ${slot.isActive ? 'ring-2 ring-primary/60' : ''}`}
        onClick={slot.open}
      >
        <HabitIconGlyph icon={value} size="large" />
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border border-border-light bg-surface text-text-secondary shadow-sm"
        >
          <PencilIcon className="size-3" />
        </span>
      </Button>
      {slot.isOpen && <HabitIconPicker value={value} onApply={onChange} slot={slot} />}
    </div>
  );
};

export default HabitIconField;
