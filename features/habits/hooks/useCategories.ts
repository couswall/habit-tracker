import {useState} from 'react';

import {DEFAULT_CATEGORIES} from '@/features/habits/constants/category.defaults';
import {CATEGORY_ERROR} from '@/features/habits/constants/category.errors';
import type {ICategory} from '@/features/habits/types';
import {CategoryError, isDuplicateCategoryName} from '@/features/habits/utils/category';

export const useCategories = () => {
  const [categories, setCategories] = useState<ICategory[]>(DEFAULT_CATEGORIES);

  const save = (name: string, id?: string): ICategory => {
    if (isDuplicateCategoryName(categories, name, id)) {
      throw new CategoryError(CATEGORY_ERROR.DUPLICATE_NAME);
    }

    const saved = {id: id ?? crypto.randomUUID(), name};
    setCategories((current) =>
      id === undefined
        ? [...current, saved]
        : current.map((category) => (category.id === id ? saved : category))
    );
    return saved;
  };

  const remove = (id: string) => {
    setCategories((current) => current.filter((category) => category.id !== id));
  };

  return {categories, save, remove};
};
