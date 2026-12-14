import {useState} from 'react';

import Button from '@/components/atoms/Button';
import EmptyHabitsState from '@/features/habits/components/EmptyHabitsState';
import HabitForm from '@/features/habits/components/HabitForm/HabitForm';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import {useCategories} from '@/features/habits/hooks/useCategories';
import {useHabits} from '@/features/habits/hooks/useHabits';
import type {Habit, HabitWrite} from '@/features/habits/schemas/habit.schema';
import {formatHabitSchedule} from '@/features/habits/schemas/habit-schedule.schema';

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
                        className="grid shrink-0 place-items-center"
                        style={{color: habit.color}}
                      >
                        <HabitIconGlyph icon={habit.icon} size="small" />
                      </span>
                      {habit.name}
                      {!habit.isActive && (
                        <span className="rounded-full border border-border-light px-2 py-0.5 text-xs font-medium text-text-secondary">
                          Paused
                        </span>
                      )}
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
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    aria-label={`Edit ${habit.name}`}
                    onClick={() => setEditor({habit})}
                  >
                    Edit
                  </Button>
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
