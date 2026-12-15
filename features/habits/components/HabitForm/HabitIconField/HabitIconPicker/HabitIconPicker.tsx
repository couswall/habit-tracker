'use client';

import {useId, useRef, useState} from 'react';

import Button from '@/components/atoms/Button';
import RadioGroup from '@/components/molecules/RadioGroup';
import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import type {DockedPanel} from '@/components/molecules/SidePanel';
import EmojiEntry from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/EmojiEntry';
import HabitIconCatalogue from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/HabitIconCatalogue';
import SelectedIconPreview from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/SelectedIconPreview';
import {
  DEFAULT_HABIT_ICON,
  HABIT_ICON_TYPE,
} from '@/features/habits/constants/habit-icon.catalogue';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';

const iconTypeOptions = [
  {value: HABIT_ICON_TYPE.ICON, label: 'Icons'},
  {value: HABIT_ICON_TYPE.EMOJI, label: 'Emojis'},
] as const;

// Edits a draft icon that reaches the form only through onApply. Opens on the tab of
// the current icon with its tile focused.
const HabitIconPicker = ({
  value,
  onApply,
  onClose,
  docked,
}: {
  value: HabitIcon;
  onApply: (icon: HabitIcon) => void;
  onClose: () => void;
  docked?: Pick<DockedPanel, 'hidden'>;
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
    <ResponsivePopover
      title="Choose icon"
      closeLabel="Close icon picker"
      popoverClassName="left-0 w-[22.5rem] rounded-2xl p-4"
      showPopoverHeader
      initialFocusRef={tileRef}
      onClose={onClose}
      docked={docked}
      actions={
        <>
          <Button type="button" variant="ghost" size="small" shape="round" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            size="small"
            shape="round"
            onClick={() => {
              onApply(draft);
              onClose();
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
        options={iconTypeOptions}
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
  );
};

export default HabitIconPicker;
