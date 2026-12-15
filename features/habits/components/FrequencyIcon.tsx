import {HABIT_FREQUENCY, type HabitSchedule} from '@/features/habits/schemas/habit-schedule.schema';

const CALENDAR_PATH =
  'M6 3v4m12-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 10h2m4 0h2';
const REPEAT_PATH = 'm17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3';

const paths: Record<HabitSchedule['frequencyType'], string> = {
  [HABIT_FREQUENCY.EVERY_DAY]: CALENDAR_PATH,
  [HABIT_FREQUENCY.SPECIFIC_DAYS]: CALENDAR_PATH,
  [HABIT_FREQUENCY.FLEXIBLE]: REPEAT_PATH,
};

const FrequencyIcon = ({frequency}: {frequency: HabitSchedule['frequencyType']}) => (
  <svg
    aria-hidden="true"
    className="size-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={paths[frequency]} />
  </svg>
);

export default FrequencyIcon;
