import {useCallback, useEffect, useRef, useState} from 'react';

import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';
import type {HabitRepository} from '@/features/habits/domain/habit.repository';

export const HABITS_STATUS = {LOADING: 'loading', READY: 'ready', ERROR: 'error'} as const;

type HabitsState =
  | {status: typeof HABITS_STATUS.LOADING}
  | {status: typeof HABITS_STATUS.READY; habits: Habit[]; refreshError?: string}
  | {status: typeof HABITS_STATUS.ERROR; message: string};

export const useHabits = (repository: HabitRepository) => {
  const [state, setState] = useState<HabitsState>({status: HABITS_STATUS.LOADING});
  const revision = useRef(0);
  const [request, setRequest] = useState(0);
  const refresh = useCallback(() => {
    revision.current += 1;
    setRequest(revision.current);
  }, []);

  useEffect(() => repository.subscribe?.(refresh), [repository, refresh]);

  useEffect(() => {
    let active = true;
    void repository.list().then(
      (habits) => {
        if (active && revision.current === request) setState({status: HABITS_STATUS.READY, habits});
      },
      (error: unknown) => {
        if (active && revision.current === request) {
          setState((current) =>
            current.status === HABITS_STATUS.READY
              ? {...current, refreshError: 'Could not refresh habits.'}
              : {
                  status: HABITS_STATUS.ERROR,
                  message:
                    error instanceof Error ? error.message : 'Saved habits could not be read.',
                }
          );
        }
      }
    );
    return () => {
      active = false;
    };
  }, [repository, request]);

  const retry = () => {
    setState((current) =>
      current.status === HABITS_STATUS.READY ? current : {status: HABITS_STATUS.LOADING}
    );
    refresh();
  };

  const save = async (input: HabitWrite, id?: string) => {
    const saved =
      id === undefined ? await repository.create(input) : await repository.update(id, input);
    setState((current) => {
      const habits = current.status === HABITS_STATUS.READY ? current.habits : [];
      const nextHabits = habits.some((habit) => habit.id === saved.id)
        ? habits.map((habit) => (habit.id === saved.id ? saved : habit))
        : [...habits, saved];
      return {status: HABITS_STATUS.READY, habits: nextHabits};
    });
    refresh();
  };

  return {state, retry, save};
};
