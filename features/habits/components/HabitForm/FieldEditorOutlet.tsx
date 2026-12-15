import type {ReactNode} from 'react';
import {createPortal} from 'react-dom';

import type {DockedPanel} from '@/components/molecules/SidePanel';
import type {FieldEditorSlot} from '@/features/habits/hooks/useHabitFormEditors';

// Renders a field's editor where its slot puts it: in place as a popover, or portalled
// into the sidebar, where it stays mounted while another field's editor is shown.
const FieldEditorOutlet = ({
  slot,
  children,
}: {
  slot: FieldEditorSlot;
  children: (docked?: Pick<DockedPanel, 'hidden'>) => ReactNode;
}) => {
  if (!slot.container) return slot.isActive && children();
  return slot.isOpen && createPortal(children({hidden: !slot.isActive}), slot.container);
};

export default FieldEditorOutlet;
