'use client';

import {useId, useRef, useState} from 'react';

import Button from '@/components/atoms/Button';
import RadioGroup from '@/components/molecules/RadioGroup';
import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import EmojiEntry from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/EmojiEntry';
import HabitIconCatalogue from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/HabitIconCatalogue';
import SelectedIconPreview from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/SelectedIconPreview';
import {
  DEFAULT_HABIT_ICON,
  HABIT_ICON_TYPE,
} from '@/features/habits/constants/habit-icon.catalogue';
import {HABIT_ICON_TYPE_OPTIONS} from '@/features/habits/constants/habit-icon.picker';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';
import type {IFieldEditorSlot} from '@/features/habits/types';

const HabitIconPicker = ({
  value,
  onApply,
  slot,
}: {
  value: HabitIcon;
  onApply: (icon: HabitIcon) => void;
  slot: IFieldEditorSlot;
}) => {
  const iconTypeName = useId();
  const [draft, setDraft] = useState(value);
  const [tab, setTab] = useState<HabitIconType>(value.type);
  const tileRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setDraft(DEFAULT_HABIT_ICON);
    setTab(DEFAULT_HABIT_ICON.type);
  };

  return (
    <FieldEditorOutlet slot={slot}>
      {(docked) => (
        <ResponsivePopover
          title="Choose icon"
          closeLabel="Close icon picker"
          popoverClassName="left-0 w-[22.5rem] rounded-2xl p-4"
          showPopoverHeader
          initialFocusRef={tileRef}
          onClose={slot.close}
          docked={docked}
          actions={
            <>
              <Button type="button" variant="ghost" size="small" shape="round" onClick={slot.close}>
                Cancel
              </Button>
              <Button
                type="button"
                size="small"
                shape="round"
                onClick={() => {
                  onApply(draft);
                  slot.close();
                }}
              >
                Apply icon
              </Button>
            </>
          }
        >
          <SelectedIconPreview icon={draft} onReset={reset} />
          <RadioGroup
            legend="Icon type"
            hideLegend
            name={iconTypeName}
            appearance="segmented"
            options={HABIT_ICON_TYPE_OPTIONS}
            value={tab}
            onChange={setTab}
          />
          <div className="mt-3">
            {/* Keyed so each tab starts with its own search and category. */}
            <HabitIconCatalogue
              key={tab}
              type={tab}
              value={draft}
              onChange={setDraft}
              inputRef={tileRef}
            >
              {tab === HABIT_ICON_TYPE.EMOJI && <EmojiEntry value={draft} onChange={setDraft} />}
            </HabitIconCatalogue>
          </div>
        </ResponsivePopover>
      )}
    </FieldEditorOutlet>
  );
};

export default HabitIconPicker;
