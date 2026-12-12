'use client';

import {useId, useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm, useWatch} from 'react-hook-form';
import {z} from 'zod';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Dialog from '@/components/molecules/Dialog';
import {
  type Category,
  CATEGORY_ERROR,
  CategoryError,
  type CategoryErrorCode,
} from '@/features/habits/domain/category.entity';

const categoryFormSchema = z.object({name: z.string().trim().min(1, 'Enter a category name.')});
type CategoryFormValues = z.input<typeof categoryFormSchema>;

const CATEGORY_ERROR_MESSAGE: Record<CategoryErrorCode, string> = {
  [CATEGORY_ERROR.DUPLICATE_NAME]: 'A category with this name already exists.',
};

const CATEGORY_FORM_COPY = {
  create: {
    title: 'Create Category',
    description: 'Create a category to organise your habits.',
    action: 'Create Category',
  },
  edit: {
    title: 'Edit Category',
    description: 'Update the name of your category.',
    action: 'Save Changes',
  },
} as const;

const CategoryForm = ({
  category,
  onBack,
  onClose,
  onSave,
}: {
  category?: Category;
  onBack: () => void;
  onClose: () => void;
  onSave: (name: string) => Promise<void>;
}) => {
  const formId = useId();
  const [saveError, setSaveError] = useState<string>();
  const {
    register,
    control,
    handleSubmit,
    formState: {errors, isSubmitting},
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {name: category?.name ?? ''},
  });
  const isEditing = category !== undefined;
  const copy = CATEGORY_FORM_COPY[isEditing ? 'edit' : 'create'];
  const currentName = useWatch({control, name: 'name'}).trim();
  const isUnchanged = isEditing && currentName === category?.name;

  const submit = async ({name}: CategoryFormValues) => {
    setSaveError(undefined);
    try {
      await onSave(name.trim());
    } catch (error) {
      setSaveError(
        error instanceof CategoryError
          ? CATEGORY_ERROR_MESSAGE[error.code]
          : 'The category could not be saved.'
      );
    }
  };

  return (
    <Dialog
      title={copy.title}
      description={copy.description}
      onClose={onClose}
      onBack={onBack}
      backLabel="Back to categories"
      closeLabel="Close categories"
      busy={isSubmitting}
      variant="sheet"
      actions={
        <>
          <Button
            type="button"
            variant="ghost"
            size="medium"
            shape="round"
            onClick={onBack}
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
            disabled={isSubmitting || currentName.length === 0 || isUnchanged}
          >
            {isSubmitting ? 'Saving...' : copy.action}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        className="form-compact space-y-6"
        noValidate
        onSubmit={handleSubmit(submit)}
      >
        <Input
          label="Category name"
          placeholder="e.g. Personal development"
          autoComplete="off"
          autoFocus
          required
          disabled={isSubmitting}
          error={errors.name?.message}
          {...register('name')}
        />
        {saveError && (
          <p role="alert" className="text-sm text-danger">
            {saveError}
          </p>
        )}
      </form>
    </Dialog>
  );
};

export default CategoryForm;
