'use client';

import {useId} from 'react';

import ChevronDownIcon from '@/components/atoms/icons/ChevronDownIcon';
import CategorySelector from '@/features/habits/components/HabitForm/HabitCategoryField/CategorySelector/CategorySelector';
import {MAX_VISIBLE_CATEGORY_CHIPS} from '@/features/habits/constants/category-field';
import type {CategoryEditor, IFieldEditorSlot} from '@/features/habits/types';

const HabitCategoryField = ({
  editor,
  disabled,
  slot,
}: {
  editor: CategoryEditor;
  disabled: boolean;
  slot: IFieldEditorSlot;
}) => {
  const triggerId = useId();
  const {categories, selectedIds} = editor;
  const isOpen = slot.isActive;
  const isReplacedByDialog = editor.flow !== undefined && !slot.container;
  const selectedNames = categories.filter(({id}) => selectedIds.includes(id)).map(({name}) => name);
  const visibleNames = selectedNames.slice(0, MAX_VISIBLE_CATEGORY_CHIPS);
  const hiddenCount = selectedNames.length - visibleNames.length;

  return (
    <div className="relative">
      <label className="form-label" htmlFor={triggerId}>
        Categories
      </label>
      <button
        id={triggerId}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={`form-control flex min-h-11 items-center justify-between gap-3 text-left text-sm ${
          isOpen ? 'border-primary ring-2 ring-primary/20' : ''
        }`}
        onClick={slot.open}
        disabled={disabled}
      >
        {visibleNames.length ? (
          <span className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden">
            {visibleNames.map((name) => (
              <span
                key={name}
                className="max-w-32 shrink-0 truncate rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium"
              >
                {name}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="shrink-0 text-xs font-medium text-text-secondary">
                +{hiddenCount} more
              </span>
            )}
          </span>
        ) : (
          <span className="truncate">Select categories</span>
        )}
        <ChevronDownIcon
          className={`size-5 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-primary' : 'text-text-secondary'
          }`}
        />
      </button>
      {slot.isOpen && !isReplacedByDialog && (
        <CategorySelector
          categories={categories}
          selectedIds={selectedIds}
          onChange={editor.setSelectedIds}
          onCreate={editor.startCreate}
          onEdit={editor.startEdit}
          onDelete={editor.startDelete}
          slot={slot}
        />
      )}
    </div>
  );
};

export default HabitCategoryField;
