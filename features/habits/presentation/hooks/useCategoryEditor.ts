import {useState} from 'react';

import type {Category} from '@/features/habits/domain/category.entity';
import type {CategoryStore} from '@/features/habits/presentation/hooks/useCategories';
import {CATEGORY_FLOW, type CategoryFlow} from '@/features/habits/presentation/types/category';

// Editor-local category state: which category dialog is open and which categories
// the habit being edited has selected. It resets whenever the habit editor closes.
export const useCategoryEditor = (store: CategoryStore) => {
  const [flow, setFlow] = useState<CategoryFlow>();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const openSelector = () => setFlow({step: CATEGORY_FLOW.SELECTOR});

  // The mutations are async so the category dialogs already have the contract a
  // persisted store will need.
  const create = async (name: string) => {
    const created = store.save(name);
    setSelectedIds((ids) => [...ids, created.id]);
    openSelector();
  };

  const rename = async (category: Category, name: string) => {
    store.save(name, category.id);
    openSelector();
  };

  const remove = async (category: Category) => {
    store.remove(category.id);
    setSelectedIds((ids) => ids.filter((id) => id !== category.id));
    openSelector();
  };

  return {
    categories: store.categories,
    flow,
    selectedIds,
    setSelectedIds,
    openSelector,
    close: () => setFlow(undefined),
    startCreate: () => setFlow({step: CATEGORY_FLOW.CREATE}),
    startEdit: (category: Category) => setFlow({step: CATEGORY_FLOW.EDIT, category}),
    startDelete: (category: Category) => setFlow({step: CATEGORY_FLOW.DELETE, category}),
    create,
    rename,
    remove,
  };
};

export type CategoryEditor = ReturnType<typeof useCategoryEditor>;
