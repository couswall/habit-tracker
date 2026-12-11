import type {Category} from '@/features/habits/domain/category.entity';

export const DEFAULT_CATEGORIES: Category[] = [
  {id: 'health', name: 'Health'},
  {id: 'fitness', name: 'Fitness'},
  {id: 'learning', name: 'Learning'},
  {id: 'personal', name: 'Personal'},
  {id: 'work', name: 'Work'},
];
