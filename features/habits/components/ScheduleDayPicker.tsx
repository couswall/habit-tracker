import {type Ref, useId} from 'react';

import {
  MONTH_DAY_PICKER_OPTIONS,
  WEEKDAY_PICKER_OPTIONS,
} from '@/features/habits/constants/habit-schedule.options';
import {HABIT_PERIOD} from '@/features/habits/schemas/habit-schedule.schema';
import type {SpecificSchedule} from '@/features/habits/types';
import {bindDays} from '@/features/habits/utils/day-picker';

const ScheduleDayPicker = ({
  schedule,
  onChange,
  disabled,
  error,
  firstDayRef,
}: {
  schedule: SpecificSchedule;
  onChange: (schedule: SpecificSchedule) => void;
  disabled: boolean;
  error?: string;
  firstDayRef?: Ref<HTMLButtonElement>;
}) => {
  const errorId = useId();
  const isWeekly = schedule.goalPeriod === HABIT_PERIOD.WEEKLY;
  const unit = isWeekly ? 'week' : 'month';
  const selectedDays = isWeekly ? schedule.daysOfWeek.length : schedule.daysOfMonth.length;
  const days = isWeekly
    ? bindDays(WEEKDAY_PICKER_OPTIONS, schedule.daysOfWeek, (daysOfWeek) =>
        onChange({...schedule, daysOfWeek})
      )
    : bindDays(MONTH_DAY_PICKER_OPTIONS, schedule.daysOfMonth, (daysOfMonth) =>
        onChange({...schedule, daysOfMonth})
      );

  return (
    <fieldset
      aria-label={`Days of the ${unit}`}
      aria-describedby={error ? errorId : undefined}
      disabled={disabled}
      className="min-w-0 disabled:opacity-60"
    >
      <div className="mb-4 text-xs text-text-secondary">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-semibold">
          <span>{unit === 'week' ? 'Select days' : 'Days of the month'}</span>
          <span className="text-primary">
            {selectedDays} {selectedDays === 1 ? 'day' : 'days'} / {unit}
          </span>
        </div>
        {unit === 'month' && (
          <p className="mt-1">Choose the days of the month you want to complete this habit.</p>
        )}
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {days.map(({value, label, accessibleLabel, pressed, toggle}, index) => (
          <button
            key={value}
            ref={index === 0 ? firstDayRef : undefined}
            aria-describedby={index === 0 && error ? errorId : undefined}
            type="button"
            aria-label={accessibleLabel}
            aria-pressed={pressed}
            onClick={toggle}
            className={`grid min-h-10 cursor-pointer place-content-center place-items-center rounded-xl px-0.5 text-xs font-medium transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:active:scale-100 ${unit === 'week' ? 'min-h-11 gap-0.5 sm:min-h-12' : 'sm:min-h-9 lg:min-h-8'} ${pressed ? 'bg-primary font-bold text-on-primary shadow-md shadow-primary/35' : 'bg-surface text-text-secondary hover:bg-surface-raised hover:text-text-primary'}`}
          >
            {label}
            {unit === 'week' && (
              <span aria-hidden="true" className="grid h-3 place-items-center leading-none">
                {pressed ? (
                  <span>&#10003;</span>
                ) : (
                  <span className="size-1.5 rounded-full bg-text-muted" />
                )}
              </span>
            )}
          </button>
        ))}
      </div>
      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default ScheduleDayPicker;
