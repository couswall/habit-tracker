import {FREQUENCY_ICON_PATH} from '@/features/habits/constants/habit-schedule.icons';
import type {HabitSchedule} from '@/features/habits/schemas/habit-schedule.schema';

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
    <path d={FREQUENCY_ICON_PATH[frequency]} />
  </svg>
);

export default FrequencyIcon;
