import {useState} from 'react';

import {CATEGORY_FLOW} from '@/features/habits/constants/category-flow';
import type {CategoryFlow, CategoryStore, ICategory} from '@/features/habits/types';

export const useCategoryEditor = (store: CategoryStore) => {
  const [flow, setFlow] = useState<CategoryFlow>();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const closeFlow = () => setFlow(undefined);

  // Async on purpose: the category dialogs already handle the pending and failed states
  // a persisted store will have.
  const create = async (name: string) => {
    const created = store.save(name);
    setSelectedIds((ids) => [...ids, created.id]);
    closeFlow();
  };

  const rename = async (category: ICategory, name: string) => {
    store.save(name, category.id);
    closeFlow();
  };

  const remove = async (category: ICategory) => {
    store.remove(category.id);
    setSelectedIds((ids) => ids.filter((id) => id !== category.id));
    closeFlow();
  };

  return {
    categories: store.categories,
    flow,
    selectedIds,
    setSelectedIds,
    closeFlow,
    startCreate: () => setFlow({step: CATEGORY_FLOW.CREATE}),
    startEdit: (category: ICategory) => setFlow({step: CATEGORY_FLOW.EDIT, category}),
    startDelete: (category: ICategory) => setFlow({step: CATEGORY_FLOW.DELETE, category}),
    create,
    rename,
    remove,
  };
};
