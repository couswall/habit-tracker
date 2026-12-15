import {type Control, useWatch} from 'react-hook-form';

import FrequencyIcon from '@/features/habits/components/FrequencyIcon';
import {HABIT_PERIOD_LABEL} from '@/features/habits/constants/habit-schedule.labels';
import type {HabitWrite} from '@/features/habits/schemas/habit.schema';
import type {HabitFormInput} from '@/features/habits/schemas/habit-form.schema';
import {describeScheduleInput} from '@/features/habits/utils/schedule-summary';

// A one-row reminder of the schedule while a field editor covers the schedule panel. It
// must stay one row: the details column has no spare height in the two-column layout.
const HabitScheduleSummary = ({
  control,
}: {
  control: Control<HabitFormInput, unknown, HabitWrite>;
}) => {
  const schedule = useWatch({control, name: 'schedule'});
  const summary = describeScheduleInput(schedule);

  return (
    <section
      aria-label="Schedule summary"
      className={`flex items-center gap-2.5 rounded-xl border bg-surface-inset px-2.5 py-1.5 transition-opacity duration-200 starting:opacity-0 ${
        summary.isComplete ? 'border-border-light' : 'border-dashed border-white/20'
      }`}
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary [&>svg]:size-4">
        <FrequencyIcon frequency={schedule.frequencyType} />
      </span>
      <p className="flex min-w-0 items-baseline gap-2 text-sm">
        <span className="shrink-0 text-[0.6875rem] font-semibold tracking-[0.06em] text-primary uppercase">
          {HABIT_PERIOD_LABEL[schedule.goalPeriod]}
        </span>
        <span
          title={summary.text}
          className={`truncate font-medium ${
            summary.isComplete ? 'text-text-primary' : 'text-text-secondary'
          }`}
        >
          {summary.text}
        </span>
      </p>
    </section>
  );
};

export default HabitScheduleSummary;
