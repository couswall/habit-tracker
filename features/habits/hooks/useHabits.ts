import {useState} from 'react';

import type {Habit, HabitWrite} from '@/features/habits/schemas/habit.schema';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);

  const save = ({description, ...draft}: HabitWrite, id?: string) => {
    const habit: Habit = {
      ...draft,
      ...(description ? {description} : {}),
      id: id ?? crypto.randomUUID(),
    };
    setHabits((current) =>
      id === undefined
        ? [...current, habit]
        : current.map((saved) => (saved.id === id ? habit : saved))
    );
  };

  return {habits, save};
};
