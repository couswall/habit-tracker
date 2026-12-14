'use client';

import {useId, useState} from 'react';

import {HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';
import {habitEmojiSchema, type HabitIcon} from '@/features/habits/schemas/habit-icon.schema';

// A field for any emoji outside the catalogue. Typed text that is not a single emoji
// stays here with an error and leaves the selection unchanged, until a new selection
// replaces it.
const EmojiEntry = ({value, onChange}: {value: HabitIcon; onChange: (icon: HabitIcon) => void}) => {
  const id = useId();
  const hintId = `${id}-hint`;
  const emoji = value.type === HABIT_ICON_TYPE.EMOJI ? value.value : '';
  const [invalidEntry, setInvalidEntry] = useState<{text: string; typedOver: string}>();
  const text = invalidEntry?.typedOver === emoji ? invalidEntry.text : undefined;
  const error = text?.trim()
    ? habitEmojiSchema.safeParse(text).error?.issues[0]?.message
    : undefined;

  const handleChange = (input: string) => {
    const result = habitEmojiSchema.safeParse(input);
    if (result.success) {
      setInvalidEntry(undefined);
      onChange({type: HABIT_ICON_TYPE.EMOJI, value: result.data});
    } else {
      setInvalidEntry({text: input, typedOver: emoji});
    }
  };

  return (
    <div className="pb-3">
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-text-secondary">
        Enter an emoji
      </label>
      <input
        id={id}
        type="text"
        value={text ?? emoji}
        placeholder="Paste or type an emoji"
        autoComplete="off"
        spellCheck={false}
        aria-invalid={error !== undefined}
        aria-describedby={hintId}
        // Typing replaces the shown emoji instead of adding a second one.
        onFocus={(event) => event.target.select()}
        onChange={(event) => handleChange(event.target.value)}
        className="form-control-sm sm:py-1.5 sm:text-xs"
      />
      <p
        id={hintId}
        className={error ? 'form-error' : 'mt-1 text-xs leading-tight text-text-secondary'}
      >
        {error ?? "Use your device's emoji keyboard or choose an emoji below."}
      </p>
    </div>
  );
};

export default EmojiEntry;
