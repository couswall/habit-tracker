export interface Category {
  id: string;
  name: string;
}

export const CATEGORY_ERROR = {
  DUPLICATE_NAME: 'duplicate-name',
} as const;

export type CategoryErrorCode = (typeof CATEGORY_ERROR)[keyof typeof CATEGORY_ERROR];

export class CategoryError extends Error {
  constructor(readonly code: CategoryErrorCode) {
    super(code);
    this.name = 'CategoryError';
  }
}

const normalizeCategoryName = (name: string) => name.trim().toLowerCase();

export const isDuplicateCategoryName = (
  categories: Category[],
  name: string,
  excludeId?: string
) => {
  const normalizedName = normalizeCategoryName(name);
  return categories.some(
    (category) =>
      category.id !== excludeId && normalizeCategoryName(category.name) === normalizedName
  );
};
