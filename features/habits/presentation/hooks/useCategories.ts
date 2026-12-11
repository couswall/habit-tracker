import {useState} from 'react';

import {
  type Category,
  CATEGORY_ERROR,
  CategoryError,
  isDuplicateCategoryName,
} from '@/features/habits/domain/category.entity';
import {DEFAULT_CATEGORIES} from '@/features/habits/presentation/constants/category.defaults';

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);

  const save = (name: string, id?: string): Category => {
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

export type CategoryStore = ReturnType<typeof useCategories>;
