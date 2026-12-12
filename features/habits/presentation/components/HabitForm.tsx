'use client';

import {type ReactNode, useId, useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Textarea from '@/components/atoms/Textarea';
import Dialog from '@/components/molecules/Dialog';
import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';
import {dailySchedule} from '@/features/habits/domain/habit.schedule';
import CategoryFlowDialogs from '@/features/habits/presentation/components/CategoryFlowDialogs';
import HabitCategoryField from '@/features/habits/presentation/components/HabitCategoryField';
import HabitColorField from '@/features/habits/presentation/components/HabitColorField/HabitColorField';
import HabitScheduleField from '@/features/habits/presentation/components/HabitScheduleField';
import {DEFAULT_HABIT_COLOR} from '@/features/habits/presentation/constants/habit-color.catalogue';
import type {CategoryStore} from '@/features/habits/presentation/hooks/useCategories';
import {useCategoryEditor} from '@/features/habits/presentation/hooks/useCategoryEditor';
import {
  type HabitFormInput,
  habitFormSchema,
} from '@/features/habits/presentation/validation/habit-form.schema';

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
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    formState: {errors, isSubmitting},
  } = useForm<HabitFormInput, unknown, HabitWrite>({
    resolver: zodResolver(habitFormSchema),
    defaultValues: {
      name: habit?.name ?? '',
      description: habit?.description ?? '',
      color: habit?.color ?? DEFAULT_HABIT_COLOR,
      schedule: habit?.schedule ?? dailySchedule,
    },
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
              size="pill"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form={formId}
              size="pill"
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
            <HabitCategoryField editor={categoryEditor} disabled={isSubmitting} />
            <HabitColorField control={control} disabled={isSubmitting} />
          </div>

          <section
            aria-label="Schedule"
            className="space-y-5 lg:row-span-2 lg:flex lg:flex-col lg:gap-3 lg:space-y-0 lg:rounded-2xl lg:border lg:border-border-light lg:bg-surface-inset lg:p-5"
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
      <CategoryFlowDialogs editor={categoryEditor} />
    </>
  );
};

// Section headings only appear in the two-column desktop layout.
const SectionTitle = ({children}: {children: ReactNode}) => (
  <h2 className="hidden text-xs font-semibold tracking-[0.08em] text-text-secondary uppercase lg:block">
    {children}
  </h2>
);

export default HabitForm;
