import type {CATEGORY_ERROR} from '@/features/habits/constants/category.errors';
import type {CATEGORY_FLOW} from '@/features/habits/constants/category-flow';
import type {HABIT_FORM_EDITOR} from '@/features/habits/constants/habit-form.editors';
import type {HABIT_ICON_CATEGORIES} from '@/features/habits/constants/habit-icon.catalogue';
import type {useCategories} from '@/features/habits/hooks/useCategories';
import type {useCategoryEditor} from '@/features/habits/hooks/useCategoryEditor';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';
import type {HABIT_FREQUENCY, HabitSchedule} from '@/features/habits/schemas/habit-schedule.schema';

export interface ICategory {
  id: string;
  name: string;
}

export type CategoryErrorCode = (typeof CATEGORY_ERROR)[keyof typeof CATEGORY_ERROR];

export type CategoryFlow =
  | {step: typeof CATEGORY_FLOW.CREATE}
  | {step: typeof CATEGORY_FLOW.EDIT; category: ICategory}
  | {step: typeof CATEGORY_FLOW.DELETE; category: ICategory};

export type CategoryStore = ReturnType<typeof useCategories>;

export type CategoryEditor = ReturnType<typeof useCategoryEditor>;

export type HabitFormEditor = (typeof HABIT_FORM_EDITOR)[keyof typeof HABIT_FORM_EDITOR];

export interface IFieldEditorSlot {
  container?: HTMLElement;
  isOpen: boolean;
  isActive: boolean;
  open: () => void;
  close: () => void;
}

export interface IHabitColorOption {
  value: string;
  label: string;
}

export interface ICustomColorDraft {
  color: string;
  hexText: string;
}

export interface IHabitEmojiOption {
  value: string;
  label: string;
}

export type HabitIconName = (typeof HABIT_ICON_CATEGORIES)[number]['icons'][number]['name'];

export interface IHabitIconOption {
  icon: HabitIcon;
  key: string;
  label: string;
  keywords: string;
}

export interface IHabitIconGroup {
  id: string;
  label: string;
  options: IHabitIconOption[];
}

export type SpecificSchedule = Extract<
  HabitSchedule,
  {frequencyType: typeof HABIT_FREQUENCY.SPECIFIC_DAYS}
>;

export type FlexibleSchedule = Extract<
  HabitSchedule,
  {frequencyType: typeof HABIT_FREQUENCY.FLEXIBLE}
>;

export type ScheduleInput =
  | Exclude<HabitSchedule, FlexibleSchedule>
  | (Omit<FlexibleSchedule, 'targetDays'> & {targetDays: number | null});

export interface IDayOption<T extends number> {
  value: T;
  label: string;
  accessibleLabel: string;
}
