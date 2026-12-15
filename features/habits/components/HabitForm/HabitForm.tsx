'use client';

import {useId, useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Textarea from '@/components/atoms/Textarea';
import Dialog from '@/components/molecules/Dialog';
import CategoryFlowDialogs from '@/features/habits/components/HabitForm/CategoryFlowDialogs';
import HabitActiveField from '@/features/habits/components/HabitForm/HabitActiveField';
import HabitCategoryField from '@/features/habits/components/HabitForm/HabitCategoryField';
import HabitColorField from '@/features/habits/components/HabitForm/HabitColorField/HabitColorField';
import HabitIconField from '@/features/habits/components/HabitForm/HabitIconField/HabitIconField';
import HabitScheduleField from '@/features/habits/components/HabitForm/HabitScheduleField';
import HabitScheduleSummary from '@/features/habits/components/HabitForm/HabitScheduleSummary';
import SectionTitle from '@/features/habits/components/HabitForm/SectionTitle';
import {DEFAULT_HABIT_COLOR} from '@/features/habits/constants/habit-color.catalogue';
import {DEFAULT_HABIT_ICON} from '@/features/habits/constants/habit-icon.catalogue';
import type {CategoryStore} from '@/features/habits/hooks/useCategories';
import {useCategoryEditor} from '@/features/habits/hooks/useCategoryEditor';
import {HABIT_FORM_EDITOR, useHabitFormEditors} from '@/features/habits/hooks/useHabitFormEditors';
import type {Habit, HabitWrite} from '@/features/habits/schemas/habit.schema';
import {type HabitFormInput, habitFormSchema} from '@/features/habits/schemas/habit-form.schema';
import {dailySchedule} from '@/features/habits/schemas/habit-schedule.schema';

const HabitForm = ({
  habit,
  categories,
  onCancel,
  onSave,
}: {
  habit?: Habit;
  categories: CategoryStore;
  onCancel: () => void;
  onSave: (draft: HabitWrite) => Promise<void>;
}) => {
  const formId = useId();
  const [saveError, setSaveError] = useState<string>();
  const categoryEditor = useCategoryEditor(categories);
  const {setSidebar, isSidebarShown, slot} = useHabitFormEditors();
  const categoriesSlot = slot(HABIT_FORM_EDITOR.CATEGORIES);
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    formState: {errors, isSubmitting},
  } = useForm<HabitFormInput, unknown, HabitWrite>({
    resolver: zodResolver(habitFormSchema),
    defaultValues: habitFormDefaults(habit),
  });

  const submit = async (draft: HabitWrite) => {
    setSaveError(undefined);
    try {
      await onSave(draft);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'The habit could not be saved.');
    }
  };

  return (
    <>
      <Dialog
        title={habit ? 'Edit habit' : 'Create habit'}
        description={habit ? undefined : 'Build a routine that works for you.'}
        className="lg:h-[min(50rem,calc(100dvh-2rem))] lg:max-w-[60rem]"
        onClose={onCancel}
        busy={isSubmitting}
        actions={
          <>
            <Button
              type="button"
              variant="ghost"
              size="medium"
              shape="round"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form={formId}
              size="medium"
              shape="round"
              className="px-6 shadow-[0_8px_25px_var(--color-primary-glow)]"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : habit ? 'Save changes' : 'Create habit'}
            </Button>
          </>
        }
      >
        <form
          id={formId}
          className="form-compact space-y-5 lg:grid lg:min-h-full lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-7 lg:space-y-0"
          noValidate
          onSubmit={handleSubmit(submit)}
        >
          <div className="space-y-4">
            <SectionTitle>Details</SectionTitle>
            <Input
              label="Habit name"
              placeholder="e.g. Read a book"
              disabled={isSubmitting}
              required
              error={errors.name?.message}
              startAddon={
                <HabitIconField
                  control={control}
                  disabled={isSubmitting}
                  slot={slot(HABIT_FORM_EDITOR.ICON)}
                />
              }
              {...register('name')}
            />
            <Textarea
              label="Description"
              optional
              rows={3}
              placeholder="Add a short description..."
              disabled={isSubmitting}
              {...register('description')}
            />
            <HabitCategoryField
              editor={categoryEditor}
              disabled={isSubmitting}
              slot={categoriesSlot}
            />
            <HabitColorField
              control={control}
              disabled={isSubmitting}
              slot={slot(HABIT_FORM_EDITOR.COLOR)}
            />
            <HabitActiveField control={control} disabled={isSubmitting} />
            {isSidebarShown && <HabitScheduleSummary control={control} />}
          </div>

          {/* Field editors portal into this desktop sidebar, which covers the schedule
              column's grid cell. Its panels are absolutely positioned, so they never
              change the column's size. */}
          <div
            ref={setSidebar}
            hidden={!isSidebarShown}
            className="relative z-10 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          />

          <section
            aria-label="Schedule"
            inert={isSidebarShown}
            className="space-y-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-3 lg:space-y-0 lg:rounded-2xl lg:border lg:border-border-light lg:bg-surface-inset lg:p-5"
          >
            <SectionTitle>Schedule</SectionTitle>
            <HabitScheduleField
              control={control}
              clearErrors={clearErrors}
              disabled={isSubmitting}
            />
          </section>
          {saveError && (
            <p role="alert" className="text-sm text-danger">
              {saveError}
            </p>
          )}
        </form>
      </Dialog>
      <CategoryFlowDialogs editor={categoryEditor} onCloseSelector={categoriesSlot.close} />
    </>
  );
};

const newHabitDefaults: HabitFormInput = {
  name: '',
  description: '',
  color: DEFAULT_HABIT_COLOR,
  icon: DEFAULT_HABIT_ICON,
  schedule: dailySchedule,
  isActive: true,
};

// The saved habit when editing, or the defaults for a new one. The id stays out because
// the form schema is strict.
const habitFormDefaults = (habit: Habit | undefined): HabitFormInput =>
  habit
    ? {
        name: habit.name,
        description: habit.description ?? '',
        color: habit.color,
        icon: habit.icon,
        schedule: habit.schedule,
        isActive: habit.isActive,
      }
    : newHabitDefaults;

export default HabitForm;
