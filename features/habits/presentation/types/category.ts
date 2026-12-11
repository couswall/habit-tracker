import type {Category} from '@/features/habits/domain/category.entity';

export const CATEGORY_FLOW = {
  SELECTOR: 'selector',
  CREATE: 'create',
  EDIT: 'edit',
  DELETE: 'delete',
} as const;

export type CategoryFlow =
  | {step: typeof CATEGORY_FLOW.SELECTOR}
  | {step: typeof CATEGORY_FLOW.CREATE}
  | {step: typeof CATEGORY_FLOW.EDIT; category: Category}
  | {step: typeof CATEGORY_FLOW.DELETE; category: Category};
