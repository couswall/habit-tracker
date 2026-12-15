'use client';

import {useEffect, useId, useRef} from 'react';

import {HexColorPicker} from 'react-colorful';

import Button from '@/components/atoms/Button';
import ColorPreview from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/CustomColorEditor/ColorPreview';
import {HABIT_COLOR_LENGTH} from '@/features/habits/schemas/habit.schema';
import type {ICustomColorDraft} from '@/features/habits/types';
import {parseHexColor} from '@/features/habits/utils/habit-color';

import styles from './CustomColorEditor.module.css';

const CustomColorEditor = ({
  value,
  draft,
  onDraftChange,
  onApply,
  onCancel,
}: {
  value: string;
  draft: ICustomColorDraft;
  onDraftChange: (draft: ICustomColorDraft) => void;
  onApply: () => void;
  onCancel: () => void;
}) => {
  const hexId = useId();
  const hexErrorId = `${hexId}-error`;
  const {color: draftColor, hexText} = draft;
  const pickerRef = useRef<HTMLDivElement>(null);
  const isHexValid = parseHexColor(hexText) !== undefined;

  // Focusing the HEX field would open the phone keyboard, and react-colorful forwards no
  // ref to its sliders; the colour area is the first.
  useEffect(() => {
    pickerRef.current?.querySelector<HTMLElement>('[role="slider"]')?.focus();
  }, []);

  const handlePickerChange = (color: string) => {
    const next = color.toUpperCase();
    onDraftChange({color: next, hexText: next});
  };

  const handleHexChange = (text: string) => {
    onDraftChange({color: parseHexColor(text) ?? draftColor, hexText: text});
  };

  return (
    <div className="space-y-3">
      <div ref={pickerRef}>
        <HexColorPicker
          color={draftColor}
          onChange={handlePickerChange}
          className={styles['picker']}
        />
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
        <ColorPreview label="New" value={draftColor} />
      </div>
      <div className="flex items-center justify-end gap-2 border-t border-border-light pt-3 sm:pt-2.5">
        <Button type="button" variant="ghost" size="small" shape="round" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="button" size="small" shape="round" disabled={!isHexValid} onClick={onApply}>
          Apply colour
        </Button>
      </div>
    </div>
  );
};

export default CustomColorEditor;
