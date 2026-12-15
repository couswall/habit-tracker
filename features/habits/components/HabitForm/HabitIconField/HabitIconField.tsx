'use client';

import {type Control, useController} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import PencilIcon from '@/components/atoms/icons/PencilIcon';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import HabitIconPicker from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/HabitIconPicker';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import type {FieldEditorSlot} from '@/features/habits/hooks/useHabitFormEditors';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import {habitIconLabel} from '@/features/habits/utils/habit-icon';

// The icon button beside the habit name. The picker anchors below it, or opens in the
// form's sidebar when there is one.
const HabitIconField = ({
  control,
  disabled,
  slot,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
  slot: FieldEditorSlot;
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
      <FieldEditorOutlet slot={slot}>
        {(docked) => (
          <HabitIconPicker value={value} onApply={onChange} onClose={slot.close} docked={docked} />
        )}
      </FieldEditorOutlet>
    </div>
  );
};

export default HabitIconField;
