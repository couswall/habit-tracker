import {z} from 'zod';

import {type Habit, habitSchema, habitWriteSchema} from '@/features/habits/domain/habit.entity';
import type {HabitRepository} from '@/features/habits/domain/habit.repository';

export const habitsStorageKey = 'habit-tracker:habits';

const snapshotSchema = z.strictObject({
  version: z.literal(1),
  habits: z
    .array(habitSchema)
    .refine((habits) => new Set(habits.map(({id}) => id)).size === habits.length),
});

type HabitStorage = Pick<Storage, 'getItem' | 'setItem'>;

const localWriteSchema = habitWriteSchema.extend({
  description: habitWriteSchema.shape.description.default(null),
});

export const readHabits = (storage: HabitStorage): Habit[] => {
  try {
    const stored = storage.getItem(habitsStorageKey);
    if (stored === null) return [];
    const data: unknown = JSON.parse(stored);
    return snapshotSchema.parse(data).habits;
  } catch {
    throw new Error('Saved habits could not be read. Your stored data has been preserved.');
  }
};

export const saveHabit = async (
  storage: HabitStorage,
  input: unknown,
  id?: string
): Promise<Habit> => {
  const {description, ...draft} = localWriteSchema.parse(input);

  const write = () => {
    const current = readHabits(storage);
    if (id !== undefined && !current.some((habit) => habit.id === id)) {
      throw new Error('This habit could not be found. Cancel and reopen it from the list.');
    }

    const habit = {
      ...draft,
      ...(description === null ? {} : {description}),
      id: id ?? crypto.randomUUID(),
    };
    const habits =
      id === undefined
        ? [...current, habit]
        : current.map((saved) => (saved.id === id ? habit : saved));
    try {
      storage.setItem(habitsStorageKey, JSON.stringify({version: 1, habits}));
    } catch {
      throw new Error(
        'The habit could not be saved. Check that browser storage is available and try again.'
      );
    }
    return habit;
  };

  // Coordinate read-modify-write across tabs when Web Locks is available.
  if (typeof navigator !== 'undefined' && navigator.locks) {
    return navigator.locks.request(habitsStorageKey, write);
  }
  return write();
};

export const localHabitRepository: HabitRepository = {
  list: async () => readHabits(window.localStorage),
  create: async (input) => saveHabit(window.localStorage, input),
  update: async (id, input) => saveHabit(window.localStorage, input, id),
  subscribe: (onChange) => {
    const syncHabits = (event: StorageEvent) => {
      if (event.key === habitsStorageKey || event.key === null) onChange();
    };
    window.addEventListener('storage', syncHabits);
    return () => window.removeEventListener('storage', syncHabits);
  },
};
