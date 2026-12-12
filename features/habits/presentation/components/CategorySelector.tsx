'use client';

import {useId, useRef, useState} from 'react';

import PlusIcon from '@/components/atoms/icons/PlusIcon';
import SearchIcon from '@/components/atoms/icons/SearchIcon';
import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import type {Category} from '@/features/habits/domain/category.entity';
import CategoryOption from '@/features/habits/presentation/components/CategoryOption';

const CategorySelector = ({
  categories,
  selectedIds,
  onChange,
  onClose,
  onCreate,
  onEdit,
  onDelete,
}: {
  categories: Category[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  onClose: () => void;
  onCreate: () => void;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}) => {
  const [query, setQuery] = useState('');
  const searchId = useId();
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

  return (
    <ResponsivePopover
      title="Choose categories"
      closeLabel="Close category selector"
      popoverClassName="right-0 left-0 rounded-xl"
      sheetClassName="overflow-hidden rounded-xl border border-border-light bg-surface-inset"
      initialFocusRef={searchRef}
      onClose={onClose}
    >
      <div className="border-b border-border-light p-3">
        <label className="sr-only" htmlFor={searchId}>
          Search categories
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            ref={searchRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-lg border border-border-light bg-surface py-2 pr-3 pl-9 text-sm text-text-primary transition-all placeholder:text-text-secondary/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex items-center justify-between border-b border-border-light bg-background/40 px-4 py-2.5">
        <span className="text-xs font-medium text-text-secondary">
          {selectedIds.length} selected
        </span>
        <button
          type="button"
          className="text-xs font-medium text-primary hover:text-primary/80 focus-visible:outline-2 focus-visible:outline-secondary"
          onClick={() => onChange([])}
        >
          Clear all
        </button>
      </div>
      <ul className="dialog-scroll max-h-56 divide-y divide-border-light/40 overflow-y-auto lg:max-h-32">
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
      <div className="border-t border-border-light bg-background/30 p-2">
        <button
          type="button"
          className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-secondary"
          onClick={onCreate}
        >
          <PlusIcon className="size-4.5" />
          Create category
        </button>
      </div>
    </ResponsivePopover>
  );
};

export default CategorySelector;
