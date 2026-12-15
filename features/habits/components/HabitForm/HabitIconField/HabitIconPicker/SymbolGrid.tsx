import {type Ref, useId} from 'react';

import CheckIcon from '@/components/atoms/icons/CheckIcon';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';
import {type HabitIconGroup, habitIconKey} from '@/features/habits/utils/habit-icon';

// Radios sharing one name across every group, so the arrow keys move through the whole
// grid. inputRef goes to the radio that takes focus: the checked one, or the first.
const SymbolGrid = ({
  groups,
  value,
  onChange,
  inputRef,
  emptyMessage,
}: {
  groups: HabitIconGroup[];
  value: HabitIcon;
  onChange: (icon: HabitIcon) => void;
  inputRef: Ref<HTMLInputElement>;
  emptyMessage: string;
}) => {
  const name = useId();
  const valueKey = habitIconKey(value);
  const visibleGroups = groups.filter(({options}) => options.length > 0);
  const options = visibleGroups.flatMap((group) => group.options);
  const focusKey = options.some(({key}) => key === valueKey) ? valueKey : options[0]?.key;

  if (options.length === 0) {
    return <p className="py-6 text-center text-sm text-text-secondary">{emptyMessage}</p>;
  }

  return (
    <div className="dialog-scroll -mx-1 max-h-[38dvh] space-y-3 overflow-y-auto px-1 pt-1 pb-1 sm:max-h-52">
      {visibleGroups.map((group) => {
        const headingId = `${name}-${group.id}`;

        return (
          <div key={group.id} role="group" aria-labelledby={headingId}>
            <p
              id={headingId}
              className="mb-2 text-[0.625rem] font-semibold tracking-wider text-text-secondary uppercase"
            >
              {group.label}
            </p>
            {/* Six columns in the popover, more in the wider desktop sidebar. */}
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))]">
              {group.options.map((option) => (
                <label
                  key={option.key}
                  className="group relative grid aspect-square cursor-pointer place-items-center rounded-xl border border-border-light bg-white/[0.03] text-text-secondary transition-colors hover:bg-surface hover:text-text-primary active:scale-95 has-checked:border-primary has-checked:text-text-primary has-checked:ring-2 has-checked:ring-primary/40 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary"
                >
                  <input
                    ref={option.key === focusKey ? inputRef : undefined}
                    type="radio"
                    name={name}
                    value={option.key}
                    checked={option.key === valueKey}
                    onChange={() => onChange(option.icon)}
                    aria-label={option.label}
                    className="sr-only"
                  />
                  <HabitIconGlyph icon={option.icon} size="medium" />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 hidden size-4 place-items-center rounded-full bg-primary text-on-primary shadow-sm group-has-checked:grid"
                  >
                    <CheckIcon className="size-2.5" strokeWidth={3.5} />
                  </span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SymbolGrid;
