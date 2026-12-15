'use client';

import {useRef, useState} from 'react';

import Button from '@/components/atoms/Button';
import PlusIcon from '@/components/atoms/icons/PlusIcon';
import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import SearchField from '@/components/molecules/SearchField';
import type {DockedPanel} from '@/components/molecules/SidePanel';
import CategoryOption from '@/features/habits/components/CategoryOption';
import type {Category} from '@/features/habits/utils/category';

// In the sidebar the list takes the panel's free height and the panel header carries the
// selection count, so the popover's toolbar row and fixed list height drop out.
const layouts = {
  popover: {
    root: '',
    search: 'border-b border-border-light p-3',
    list: 'max-h-56 lg:max-h-32',
    create: 'border-t border-border-light bg-background/30 p-2',
  },
  docked: {
    root: 'flex h-full flex-col',
    search: 'pb-3',
    list: 'min-h-0 flex-1 rounded-xl border border-border-light',
    create: 'pt-3',
  },
};

const CategorySelector = ({
  categories,
  selectedIds,
  onChange,
  onClose,
  onCreate,
  onEdit,
  onDelete,
  docked,
}: {
  categories: Category[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  onClose: () => void;
  onCreate: () => void;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  docked?: Pick<DockedPanel, 'hidden'>;
}) => {
  const layout = docked ? layouts.docked : layouts.popover;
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
    <ResponsivePopover
      title="Choose categories"
      closeLabel="Close category selector"
      popoverClassName="right-0 left-0 rounded-xl"
      sheetClassName="overflow-hidden rounded-xl border border-border-light bg-surface-inset"
      initialFocusRef={searchRef}
      onClose={onClose}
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
  );
};

export default CategorySelector;
