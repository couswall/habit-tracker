'use client';

import {useState} from 'react';

import ResponsivePopover from '@/components/molecules/ResponsivePopover';
import type {DockedPanel} from '@/components/molecules/SidePanel';
import ColorCatalogue from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/ColorCatalogue';
import CustomColorEditor from '@/features/habits/components/HabitForm/HabitColorField/HabitColorPicker/CustomColorEditor/CustomColorEditor';

const STEP = {
  CATALOGUE: 'catalogue',
  CUSTOM: 'custom',
} as const;

type Step = (typeof STEP)[keyof typeof STEP];

const titles: Record<Step, string> = {
  [STEP.CATALOGUE]: 'Choose colour',
  [STEP.CUSTOM]: 'Custom colour',
};

// Each step focuses its own control when it mounts.
const HabitColorPicker = ({
  value,
  onChange,
  onClose,
  docked,
}: {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  docked?: Pick<DockedPanel, 'hidden'>;
}) => {
  const [step, setStep] = useState<Step>(STEP.CATALOGUE);
  const isCustom = step === STEP.CUSTOM;

  const showCatalogue = () => setStep(STEP.CATALOGUE);

  return (
    <ResponsivePopover
      title={titles[step]}
      closeLabel="Close colour picker"
      popoverClassName="left-0 w-64 rounded-2xl p-3.5"
      showPopoverHeader
      onClose={onClose}
      onBack={isCustom ? showCatalogue : undefined}
      backLabel="Back to colour catalogue"
      docked={docked}
    >
      {isCustom ? (
        <CustomColorEditor
          value={value}
          onApply={(color) => {
            onChange(color);
            onClose();
          }}
          onCancel={showCatalogue}
        />
      ) : (
        <ColorCatalogue value={value} onChange={onChange} onCustom={() => setStep(STEP.CUSTOM)} />
      )}
    </ResponsivePopover>
  );
};

export default HabitColorPicker;
