'use client';

import {useId} from 'react';

import {type Control, useController} from 'react-hook-form';

import InfoIcon from '@/components/atoms/icons/InfoIcon';
import Switch from '@/components/atoms/Switch';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';

const HabitActiveField = ({
  control,
  disabled,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  disabled: boolean;
}) => {
  const labelId = useId();
  const descriptionId = useId();
  const {
    field: {ref, value, onChange, onBlur},
  } = useController({name: 'isActive', control});

  return (
    <fieldset disabled={disabled} className="min-w-0 disabled:opacity-60">
      <legend className="form-label">Settings</legend>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border-light bg-surface-inset px-3.5 py-2.5">
        <div className="min-w-0 flex-1">
          <p id={labelId} className="text-sm font-medium text-text-primary">
            Active habit
          </p>
          <p id={descriptionId} className="mt-0.5 text-xs text-text-secondary">
            {value
              ? 'This habit is included in your regular tracking.'
              : 'This habit is paused. Your existing progress is preserved.'}
          </p>
        </div>
        <Switch
          ref={ref}
          checked={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-labelledby={labelId}
          aria-describedby={descriptionId}
        />
      </div>
      {!value && (
        <p className="mt-2 flex items-start gap-1.5 text-xs text-text-secondary">
          <InfoIcon className="mt-px size-3.5 shrink-0" />
          You can reactivate this habit at any time without losing your previous progress.
        </p>
      )}
    </fieldset>
  );
};

export default HabitActiveField;
