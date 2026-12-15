'use client';

import {useId} from 'react';

import ChevronDownIcon from '@/components/atoms/icons/ChevronDownIcon';
import CategorySelector from '@/features/habits/components/CategorySelector';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import type {CategoryEditor} from '@/features/habits/hooks/useCategoryEditor';
import type {FieldEditorSlot} from '@/features/habits/hooks/useHabitFormEditors';

const MAX_VISIBLE_CATEGORY_CHIPS = 2;

const HabitCategoryField = ({
  editor,
  disabled,
  slot,
}: {
  editor: CategoryEditor;
  disabled: boolean;
  slot: FieldEditorSlot;
}) => {
  const triggerId = useId();
  const {categories, selectedIds} = editor;
  const isOpen = slot.isActive;
  // The category dialogs replace the selector popover or sheet, but open over a docked one.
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
      {!isReplacedByDialog && (
        <FieldEditorOutlet slot={slot}>
          {(docked) => (
            <CategorySelector
              categories={categories}
              selectedIds={selectedIds}
              onChange={editor.setSelectedIds}
              onClose={slot.close}
              onCreate={editor.startCreate}
              onEdit={editor.startEdit}
              onDelete={editor.startDelete}
              docked={docked}
            />
          )}
        </FieldEditorOutlet>
      )}
    </div>
  );
};

export default HabitCategoryField;
