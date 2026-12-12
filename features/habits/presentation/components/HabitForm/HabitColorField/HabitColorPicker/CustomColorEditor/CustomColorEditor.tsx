'use client';

import {useEffect, useId, useRef, useState} from 'react';

import {HexColorPicker} from 'react-colorful';

import Button from '@/components/atoms/Button';
import {HABIT_COLOR_LENGTH, habitColorSchema} from '@/features/habits/domain/habit.entity';
import ColorPreview from '@/features/habits/presentation/components/HabitForm/HabitColorField/HabitColorPicker/CustomColorEditor/ColorPreview';

import styles from './CustomColorEditor.module.css';

// Accepts hex typed or pasted with or without the leading #.
const parseHex = (text: string) => {
  const trimmed = text.trim();
  const result = habitColorSchema.safeParse(trimmed.startsWith('#') ? trimmed : `#${trimmed}`);
  return result.success ? result.data : undefined;
};

// Edits a draft colour that reaches the form only through onApply.
const CustomColorEditor = ({
  value,
  onApply,
  onCancel,
}: {
  value: string;
  onApply: (value: string) => void;
  onCancel: () => void;
}) => {
  const hexId = useId();
  const hexErrorId = `${hexId}-error`;
  const [draft, setDraft] = useState(value);
  const [hexText, setHexText] = useState(value);
  const pickerRef = useRef<HTMLDivElement>(null);
  const isHexValid = parseHex(hexText) !== undefined;

  // Focus the colour area rather than the HEX field, so the phone keyboard stays closed.
  // react-colorful does not forward a ref to its sliders; the colour area is the first.
  useEffect(() => {
    pickerRef.current?.querySelector<HTMLElement>('[role="slider"]')?.focus();
  }, []);

  const handlePickerChange = (color: string) => {
    const next = color.toUpperCase();
    setDraft(next);
    setHexText(next);
  };

  const handleHexChange = (text: string) => {
    setHexText(text);
    const parsed = parseHex(text);
    if (parsed !== undefined) setDraft(parsed);
  };

  return (
    <div className="space-y-3">
      <div ref={pickerRef}>
        <HexColorPicker color={draft} onChange={handlePickerChange} className={styles['picker']} />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <label htmlFor={hexId} className="shrink-0 text-xs font-medium text-text-secondary">
            HEX
          </label>
          <input
            id={hexId}
            type="text"
            value={hexText}
            maxLength={HABIT_COLOR_LENGTH}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={!isHexValid}
            aria-describedby={isHexValid ? undefined : hexErrorId}
            onChange={(event) => handleHexChange(event.target.value)}
            className="form-control-sm min-w-0 flex-1 bg-background font-medium uppercase sm:py-1.5 sm:text-xs"
          />
        </div>
        {!isHexValid && (
          <p id={hexErrorId} className="form-error">
            Enter six hex digits, like #D4A373.
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <ColorPreview label="Current" value={value} />
        <ColorPreview label="New" value={draft} />
      </div>
      <div className="flex items-center justify-end gap-2 border-t border-border-light pt-3 sm:pt-2.5">
        <Button type="button" variant="ghost" size="small" shape="round" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          size="small"
          shape="round"
          disabled={!isHexValid}
          onClick={() => onApply(draft)}
        >
          Apply colour
        </Button>
      </div>
    </div>
  );
};

export default CustomColorEditor;
