import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';

export interface HabitRepository {
  list(): Promise<Habit[]>;
  create(input: HabitWrite): Promise<Habit>;
  update(id: string, input: HabitWrite): Promise<Habit>;
  subscribe?(onChange: () => void): () => void;
}
