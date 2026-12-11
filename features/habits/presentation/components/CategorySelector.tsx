'use client';

import {type ReactNode, useEffect, useEffectEvent, useId, useRef, useState} from 'react';

import PlusIcon from '@/components/atoms/icons/PlusIcon';
import SearchIcon from '@/components/atoms/icons/SearchIcon';
import Dialog from '@/components/molecules/Dialog';
import type {Category} from '@/features/habits/domain/category.entity';
import CategoryOption from '@/features/habits/presentation/components/CategoryOption';
import {useMediaQuery} from '@/shared/hooks/useMediaQuery';

const DESKTOP_QUERY = '(min-width: 640px)';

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
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    searchRef.current?.focus();
  }, [isDesktop]);

  const toggleCategory = (categoryId: string) => {
    onChange(
      selectedIds.includes(categoryId)
        ? selectedIds.filter((selectedId) => selectedId !== categoryId)
        : [...selectedIds, categoryId]
    );
  };

  const content = (
    <>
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
    </>
  );

  if (isDesktop) return <CategoryPopover onClose={onClose}>{content}</CategoryPopover>;

  return (
    <Dialog
      variant="sheet"
      title="Choose categories"
      closeLabel="Close category selector"
      onClose={onClose}
    >
      <div className="overflow-hidden rounded-xl border border-border-light bg-surface-inset">
        {content}
      </div>
    </Dialog>
  );
};

// A modal popover anchored to its trigger inside the habit editor's dialog. It is not a
// Dialog because showModal() moves content to the top layer, which loses the anchoring.
// The scrim blocks outside clicks, Tab stays inside, and Escape is captured so it closes
// only the popover and not the habit editor.
const CategoryPopover = ({children, onClose}: {children: ReactNode; onClose: () => void}) => {
  const popoverRef = useRef<HTMLElement>(null);

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      popoverRef.current?.querySelectorAll<HTMLElement>(
        'input, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      ) ?? []
    );
    const first = focusable.at(0);
    const last = focusable.at(-1);
    if (first === undefined || last === undefined) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Close category selector"
        tabIndex={-1}
        className="fixed inset-0 z-30 bg-transparent"
        onClick={onClose}
      />
      <section
        ref={popoverRef}
        aria-label="Choose categories"
        role="dialog"
        aria-modal="true"
        className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-border-light bg-surface-inset shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
      >
        {children}
      </section>
    </>
  );
};

export default CategorySelector;
