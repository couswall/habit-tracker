import type {CategoryErrorCode, ICategory} from '@/features/habits/types';

export class CategoryError extends Error {
  constructor(readonly code: CategoryErrorCode) {
    super(code);
    this.name = 'CategoryError';
  }
}

const normalizeCategoryName = (name: string) => name.trim().toLowerCase();

export const isDuplicateCategoryName = (
  categories: ICategory[],
  name: string,
  excludeId?: string
) => {
  const normalizedName = normalizeCategoryName(name);
  return categories.some(
    (category) =>
      category.id !== excludeId && normalizeCategoryName(category.name) === normalizedName
  );
};
