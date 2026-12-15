'use client';

import {useRef, useState} from 'react';

import Button from '@/components/atoms/Button';
import PlusIcon from '@/components/atoms/icons/PlusIcon';
import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import SearchField from '@/components/molecules/SearchField';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import CategoryOption from '@/features/habits/components/HabitForm/HabitCategoryField/CategorySelector/CategoryOption';
import {CATEGORY_SELECTOR_LAYOUT} from '@/features/habits/constants/category-field';
import type {ICategory, IFieldEditorSlot} from '@/features/habits/types';

const CategorySelector = ({
  categories,
  selectedIds,
  onChange,
  onCreate,
  onEdit,
  onDelete,
  slot,
}: {
  categories: ICategory[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  onCreate: () => void;
  onEdit: (category: ICategory) => void;
  onDelete: (category: ICategory) => void;
  slot: IFieldEditorSlot;
}) => {
  const layout = CATEGORY_SELECTOR_LAYOUT[slot.container ? 'docked' : 'popover'];
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const toggleCategory = (categoryId: string) => {
    onChange(
      selectedIds.includes(categoryId)
        ? selectedIds.filter((selectedId) => selectedId !== categoryId)
        : [...selectedIds, categoryId]
    );
  };

  const selectionSummary = (
    <>
      <span className="text-xs font-medium text-text-secondary">{selectedIds.length} selected</span>
      <Button type="button" variant="link" size="text" onClick={() => onChange([])}>
        Clear all
      </Button>
    </>
  );

  return (
    <FieldEditorOutlet slot={slot}>
      {(docked) => (
        <ResponsivePopover
          title="Choose categories"
          closeLabel="Close category selector"
          popoverClassName="right-0 left-0 rounded-xl"
          sheetClassName="overflow-hidden rounded-xl border border-border-light bg-surface-inset"
          initialFocusRef={searchRef}
          onClose={slot.close}
          docked={docked && {...docked, meta: selectionSummary}}
        >
          <div className={layout.root}>
            <div className={layout.search}>
              <SearchField
                label="Search categories"
                value={query}
                onChange={setQuery}
                inputRef={searchRef}
                className="bg-surface pr-3"
              />
            </div>
            {!docked && (
              <div className="flex items-center justify-between border-b border-border-light bg-background/40 px-4 py-2.5">
                {selectionSummary}
              </div>
            )}
            <ul
              className={`dialog-scroll divide-y divide-border-light/40 overflow-y-auto ${layout.list}`}
            >
              {filteredCategories.length ? (
                filteredCategories.map((category) => (
                  <CategoryOption
                    key={category.id}
                    category={category}
                    isSelected={selectedIds.includes(category.id)}
                    onToggle={() => toggleCategory(category.id)}
                    onEdit={() => onEdit(category)}
                    onDelete={() => onDelete(category)}
                  />
                ))
              ) : (
                <li className="px-4 py-6 text-center text-xs text-text-secondary">
                  {query ? `No categories match "${query}"` : 'No categories yet'}
                </li>
              )}
            </ul>
            <div className={layout.create}>
              <button
                type="button"
                className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-secondary"
                onClick={onCreate}
              >
                <PlusIcon className="size-4.5" />
                Create category
              </button>
            </div>
          </div>
        </ResponsivePopover>
      )}
    </FieldEditorOutlet>
  );
};

export default CategorySelector;
