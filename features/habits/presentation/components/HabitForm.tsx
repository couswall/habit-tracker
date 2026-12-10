'use client';

import {useId, useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Textarea from '@/components/atoms/Textarea';
import Dialog from '@/components/molecules/Dialog';
import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';
import {dailySchedule} from '@/features/habits/domain/habit.schedule';
import HabitScheduleField from '@/features/habits/presentation/components/HabitScheduleField';
import {
  type HabitFormInput,
  habitFormSchema,
} from '@/features/habits/presentation/validation/habit-form.schema';

const HabitForm = ({
  habit,
  onCancel,
  onSave,
}: {
  habit?: Habit;
  onCancel: () => void;
  onSave: (draft: HabitWrite) => Promise<void>;
}) => {
  const formId = useId();
  const [saveError, setSaveError] = useState<string>();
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
    <Dialog
      title={habit ? 'Edit habit' : 'Create habit'}
      description={habit ? undefined : 'Build a routine that works for you.'}
      className="habit-editor"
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
      <form id={formId} className="space-y-5" noValidate onSubmit={handleSubmit(submit)}>
        <div className="space-y-4">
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
        </div>

        <HabitScheduleField control={control} clearErrors={clearErrors} disabled={isSubmitting} />
        {saveError && (
          <p role="alert" className="text-sm text-danger">
            {saveError}
          </p>
        )}
      </form>
    </Dialog>
  );
};

export default HabitForm;
