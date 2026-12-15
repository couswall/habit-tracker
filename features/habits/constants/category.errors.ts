import type {CategoryErrorCode} from '@/features/habits/types';

export const CATEGORY_ERROR = {
  DUPLICATE_NAME: 'duplicate-name',
} as const;

export const CATEGORY_ERROR_MESSAGE: Record<CategoryErrorCode, string> = {
  [CATEGORY_ERROR.DUPLICATE_NAME]: 'A category with this name already exists.',
};
