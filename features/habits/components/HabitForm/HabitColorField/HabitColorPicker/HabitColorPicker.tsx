'use client';

import {useState} from 'react';

import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import FieldEditorOutlet from '@/features/habits/components/HabitForm/FieldEditorOutlet';
import ColorCatalogue from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/ColorCatalogue';
import CustomColorEditor from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/CustomColorEditor/CustomColorEditor';
import type {ICustomColorDraft, IFieldEditorSlot} from '@/features/habits/types';

const HabitColorPicker = ({
  value,
  onChange,
  slot,
}: {
  value: string;
  onChange: (value: string) => void;
  slot: IFieldEditorSlot;
}) => {
  const [customDraft, setCustomDraft] = useState<ICustomColorDraft>();

  const showCatalogue = () => setCustomDraft(undefined);

  return (
    <FieldEditorOutlet slot={slot}>
      {(docked) => (
        <ResponsivePopover
          title={customDraft ? 'Custom colour' : 'Choose colour'}
          closeLabel="Close colour picker"
          popoverClassName="left-0 w-64 rounded-2xl p-3.5"
          showPopoverHeader
          onClose={slot.close}
          onBack={customDraft ? showCatalogue : undefined}
          backLabel="Back to colour catalogue"
          docked={docked}
        >
          {customDraft ? (
            <CustomColorEditor
              value={value}
              draft={customDraft}
              onDraftChange={setCustomDraft}
              onApply={() => {
                onChange(customDraft.color);
                slot.close();
              }}
              onCancel={showCatalogue}
            />
          ) : (
            <ColorCatalogue
              value={value}
              onChange={onChange}
              onCustom={() => setCustomDraft({color: value, hexText: value})}
            />
          )}
        </ResponsivePopover>
      )}
    </FieldEditorOutlet>
  );
};

export default HabitColorPicker;
