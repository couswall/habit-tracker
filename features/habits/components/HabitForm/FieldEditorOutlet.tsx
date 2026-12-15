import type {ReactNode} from 'react';
import {createPortal} from 'react-dom';

import type {IFieldEditorSlot} from '@/features/habits/types';
import type {IDockedPanel} from '@/shared/types/side-panel';

// Children remount when the container changes, so keep drafts in the component that
// renders this outlet.
const FieldEditorOutlet = ({
  slot,
  children,
}: {
  slot: IFieldEditorSlot;
  children: (docked?: Pick<IDockedPanel, 'hidden'>) => ReactNode;
}) => {
  if (!slot.container) return slot.isActive && children();
  return createPortal(children({hidden: !slot.isActive}), slot.container);
};

export default FieldEditorOutlet;
