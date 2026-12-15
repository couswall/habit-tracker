import {useId} from 'react';

import {type Control, useController, type UseFormClearErrors} from 'react-hook-form';

import NumberStepper from '@/components/molecules/NumberStepper';
import RadioGroup from '@/components/molecules/RadioGroup';
import FrequencyIcon from '@/features/habits/components/FrequencyIcon';
import ScheduleDayPicker from '@/features/habits/components/ScheduleDayPicker';
import SchedulePanel from '@/features/habits/components/SchedulePanel';
import {HABIT_PERIOD_LABEL} from '@/features/habits/constants/habit-schedule.labels';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput, ScheduleInput} from '@/features/habits/schemas/habit-form.schema';
import {
  dailySchedule,
  DAYS_PER_WEEK,
  HABIT_FREQUENCY,
  HABIT_PERIOD,
  type HabitSchedule,
  MAX_DAYS_PER_MONTH,
  MIN_SCHEDULE_DAY,
} from '@/features/habits/schemas/habit-schedule.schema';
import {describeScheduleInput} from '@/features/habits/utils/schedule-summary';

const periods = Object.values(HABIT_PERIOD).map((value) => ({
  value,
  label: HABIT_PERIOD_LABEL[value],
}));

const defaultSchedule = (period: HabitSchedule['goalPeriod']): HabitSchedule => {
  if (period === HABIT_PERIOD.WEEKLY) {
    return {
      goalPeriod: HABIT_PERIOD.WEEKLY,
      frequencyType: HABIT_FREQUENCY.SPECIFIC_DAYS,
      daysOfWeek: [],
    };
  }
  if (period === HABIT_PERIOD.MONTHLY) {
    return {
      goalPeriod: HABIT_PERIOD.MONTHLY,
      frequencyType: HABIT_FREQUENCY.SPECIFIC_DAYS,
      daysOfMonth: [],
    };
  }
  return dailySchedule;
};

const HabitScheduleField = ({
  control,
  clearErrors,
  disabled,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
  clearErrors: UseFormClearErrors<HabitFormInput>;
  disabled: boolean;
}) => {
  const formId = useId();
  const {field, fieldState} = useController({name: 'schedule', control});
  const schedule = field.value;
  const unit = schedule.goalPeriod === HABIT_PERIOD.WEEKLY ? 'week' : 'month';
  const targetMax = unit === 'week' ? DAYS_PER_WEEK : MAX_DAYS_PER_MONTH;

  const changeSchedule = (next: ScheduleInput) => {
    clearErrors('schedule');
    field.onChange(next);
  };

  return (
    <>
      <div
        className={
          schedule.goalPeriod === HABIT_PERIOD.DAILY ? 'lg:flex lg:flex-1 lg:flex-col' : ''
        }
      >
        <RadioGroup
          legend="Goal period"
          name={`${formId}-period`}
          appearance="segmented"
          disabled={disabled}
          options={periods}
          value={schedule.goalPeriod}
          onChange={(period) => changeSchedule(defaultSchedule(period))}
        />
        {schedule.goalPeriod === HABIT_PERIOD.DAILY && (
          <p
            role="status"
            className="mt-2 text-xs text-text-secondary lg:mt-4 lg:flex lg:flex-1 lg:items-center lg:justify-center lg:rounded-xl lg:border lg:border-dashed lg:border-border-light lg:p-6 lg:text-center lg:text-sm"
          >
            This habit is scheduled for every day.
          </p>
        )}
      </div>

      {schedule.goalPeriod !== HABIT_PERIOD.DAILY && (
        <>
          <RadioGroup
            legend="Frequency"
            layout="responsive-columns"
            disabled={disabled}
            name={`${formId}-frequency`}
            options={[
              {
                value: HABIT_FREQUENCY.SPECIFIC_DAYS,
                label: `Specific days of the ${unit}`,
                description: 'Choose exact days to repeat',
                icon: <FrequencyIcon frequency={HABIT_FREQUENCY.SPECIFIC_DAYS} />,
              },
              {
                value: HABIT_FREQUENCY.FLEXIBLE,
                label: `Number of days per ${unit}`,
                description: 'Flexible target count',
                icon: <FrequencyIcon frequency={HABIT_FREQUENCY.FLEXIBLE} />,
              },
            ]}
            value={schedule.frequencyType}
            onChange={(frequency) =>
              changeSchedule(
                frequency === HABIT_FREQUENCY.FLEXIBLE
                  ? {
                      goalPeriod: schedule.goalPeriod,
                      frequencyType: HABIT_FREQUENCY.FLEXIBLE,
                      targetDays: null,
                    }
                  : defaultSchedule(schedule.goalPeriod)
              )
            }
          />

          <SchedulePanel summary={describeScheduleInput(schedule).text}>
            {schedule.frequencyType === HABIT_FREQUENCY.SPECIFIC_DAYS && (
              <ScheduleDayPicker
                firstDayRef={field.ref}
                schedule={schedule}
                onChange={changeSchedule}
                error={fieldState.error?.message}
                disabled={disabled}
              />
            )}
            {schedule.frequencyType === HABIT_FREQUENCY.FLEXIBLE && (
              <NumberStepper
                inputRef={field.ref}
                label={`Days per ${unit}`}
                value={schedule.targetDays}
                min={MIN_SCHEDULE_DAY}
                max={targetMax}
                hint={`Complete this habit on any days of the ${unit}.`}
                error={fieldState.error?.message}
                disabled={disabled}
                onChange={(value) => changeSchedule({...schedule, targetDays: value})}
              />
            )}
          </SchedulePanel>
        </>
      )}
    </>
  );
};

export default HabitScheduleField;
