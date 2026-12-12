'use client';

import {useState} from 'react';

import Button from '@/components/atoms/Button';
import TrashIcon from '@/components/atoms/icons/TrashIcon';
import Spinner from '@/components/atoms/Spinner';
import Dialog from '@/components/molecules/Dialog';
import type {Category} from '@/features/habits/domain/category.entity';

const DeleteCategoryDialog = ({
  category,
  onBack,
  onClose,
  onDelete,
}: {
  category: Category;
  onBack: () => void;
  onClose: () => void;
  onDelete: () => Promise<void>;
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const confirmDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    setHasError(false);
    try {
      await onDelete();
    } catch {
      setHasError(true);
      setIsDeleting(false);
    }
  };

  return (
    <Dialog
      title="Delete category"
      onClose={onClose}
      onBack={onBack}
      backLabel="Back to categories"
      closeLabel="Close categories"
      busy={isDeleting}
      variant="sheet"
      actions={
        <>
          <Button
            type="button"
            variant="ghost"
            size="medium"
            shape="round"
            onClick={onBack}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="medium"
            shape="round"
            className="disabled:opacity-70"
            onClick={() => void confirmDelete()}
            disabled={isDeleting}
          >
            {isDeleting && <Spinner size="sm" />}
            {isDeleting ? 'Deleting...' : 'Delete category'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full bg-danger/10 text-danger"
        >
          <TrashIcon className="size-6" strokeWidth={1.8} />
        </span>
        <div className="space-y-2 text-sm leading-relaxed">
          <p className="text-text-primary">
            Are you sure you want to delete <span className="font-semibold">{category.name}</span>?
          </p>
          <p className="text-text-secondary">
            This category will be removed from all associated habits. Your habits and their progress
            will not be deleted.
          </p>
          {hasError && (
            <p role="alert" className="pt-1 text-danger">
              Couldn&apos;t delete the category. Please try again.
            </p>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default DeleteCategoryDialog;
