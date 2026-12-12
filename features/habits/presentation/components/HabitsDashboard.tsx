import {useState} from 'react';

import Button from '@/components/atoms/Button';
import type {Habit, HabitWrite} from '@/features/habits/domain/habit.entity';
import {formatHabitSchedule} from '@/features/habits/domain/habit.schedule';
import EmptyHabitsState from '@/features/habits/presentation/components/EmptyHabitsState';
import HabitForm from '@/features/habits/presentation/components/HabitForm/HabitForm';
import {useCategories} from '@/features/habits/presentation/hooks/useCategories';
import {useHabits} from '@/features/habits/presentation/hooks/useHabits';

const HabitsDashboard = () => {
  const {habits, save} = useHabits();
  const [editor, setEditor] = useState<{habit?: Habit}>();
  const categories = useCategories();

  const closeEditor = () => setEditor(undefined);

  // Async on purpose: HabitForm already handles the pending and failed states a
  // persisted save will have, even though the in-memory save cannot fail.
  const handleSave = async (draft: HabitWrite) => {
    save(draft, editor?.habit?.id);
    closeEditor();
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-text-primary sm:px-6">
      <div className="mx-auto w-full max-w-xl">
        {habits.length === 0 ? (
          <EmptyHabitsState userName="Alex" onCreate={() => setEditor({})} />
        ) : (
          <section aria-labelledby="habit-list-title">
            <h1 id="habit-list-title" className="mb-4 text-2xl font-bold">
              Your habits
            </h1>
            <ul className="space-y-3">
              {habits.map((habit) => (
                <li
                  key={habit.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4"
                >
                  <div className="min-w-0 break-words">
                    <h2 className="flex items-center gap-2 font-semibold">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{backgroundColor: habit.color}}
                      />
                      {habit.name}
                    </h2>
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
        <HabitForm
          habit={editor.habit}
          categories={categories}
          onCancel={closeEditor}
          onSave={handleSave}
        />
      )}
    </main>
  );
};

export default HabitsDashboard;
