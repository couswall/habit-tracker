import {useState} from 'react';

import Button from '@/components/atoms/Button';
import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';
import type {HabitRepository} from '@/features/habits/domain/habit.repository';
import {formatHabitSchedule} from '@/features/habits/domain/habit.schedule';
import EmptyHabitsState from '@/features/habits/presentation/components/EmptyHabitsState';
import HabitForm from '@/features/habits/presentation/components/HabitForm';
import {HABITS_STATUS, useHabits} from '@/features/habits/presentation/hooks/useHabits';

const HabitsDashboard = ({repository}: {repository: HabitRepository}) => {
  const {state, retry, save} = useHabits(repository);
  const [editor, setEditor] = useState<{habit?: Habit}>();

  const handleSave = async (draft: HabitWrite) => {
    await save(draft, editor?.habit?.id);
    setEditor(undefined);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-text-primary sm:px-6">
      <div className="mx-auto w-full max-w-xl">
        {state.status === HABITS_STATUS.READY && state.refreshError && (
          <div className="mb-4">
            <p role="alert">{state.refreshError}</p>
            <Button type="button" variant="outline" onClick={retry}>
              Retry refresh
            </Button>
          </div>
        )}
        {state.status === HABITS_STATUS.LOADING ? (
          <p>Loading habits…</p>
        ) : state.status === HABITS_STATUS.ERROR ? (
          <section className="rounded-2xl border border-border bg-surface p-6">
            <p role="alert">{state.message}</p>
            <Button type="button" variant="outline" onClick={retry}>
              Retry
            </Button>
          </section>
        ) : state.habits.length === 0 ? (
          <EmptyHabitsState userName="Alex" onCreate={() => setEditor({})} />
        ) : (
          <section aria-labelledby="habit-list-title">
            <h1 id="habit-list-title" className="mb-4 text-2xl font-bold">
              Your habits
            </h1>
            <ul className="space-y-3">
              {state.habits.map((habit) => (
                <li
                  key={habit.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4"
                >
                  <div className="min-w-0 break-words">
                    <h2 className="font-semibold">{habit.name}</h2>
                    {habit.description && (
                      <p className="whitespace-pre-wrap text-sm text-text-secondary">
                        {habit.description}
                      </p>
                    )}
                    <p className="text-sm text-text-secondary">
                      {formatHabitSchedule(habit.schedule)}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Edit ${habit.name}`}
                    className="rounded-lg border border-border-light px-4 py-2 hover:border-primary focus-visible:outline-2 focus-visible:outline-secondary"
                    onClick={() => setEditor({habit})}
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
            <Button type="button" onClick={() => setEditor({})}>
              Create habit
            </Button>
          </section>
        )}
      </div>
      {editor && (
        <HabitForm habit={editor.habit} onCancel={() => setEditor(undefined)} onSave={handleSave} />
      )}
    </main>
  );
};

export default HabitsDashboard;
