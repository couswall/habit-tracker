import {useState} from 'react';

import {useMediaQuery} from '@/shared/hooks/useMediaQuery';

// The habit form's two-column layout (Tailwind lg), the only one with room for the sidebar.
const SIDEBAR_QUERY = '(min-width: 64rem)';

export const HABIT_FORM_EDITOR = {
  ICON: 'icon',
  COLOR: 'color',
  CATEGORIES: 'categories',
} as const;

export type HabitFormEditor = (typeof HABIT_FORM_EDITOR)[keyof typeof HABIT_FORM_EDITOR];

// A field's editor. Without a container it opens as the field's own popover. With one it
// docks into the desktop sidebar, where an open editor stays mounted, and hidden unless
// it is the active one, so its unapplied draft survives a switch to another field.
export interface FieldEditorSlot {
  container?: HTMLElement;
  isOpen: boolean;
  isActive: boolean;
  open: () => void;
  close: () => void;
}

// Which field editors are open, and whether they dock into the sidebar.
export const useHabitFormEditors = () => {
  const isSidebarAvailable = useMediaQuery(SIDEBAR_QUERY);
  // A ref callback target, so it keeps React's null for a detached element.
  const [sidebar, setSidebar] = useState<HTMLElement | null>(null);
  const [openEditors, setOpenEditors] = useState<HabitFormEditor[]>([]);
  const [active, setActive] = useState<HabitFormEditor>();
  const container = (isSidebarAvailable && sidebar) || undefined;

  const open = (editor: HabitFormEditor) => {
    setOpenEditors((editors) => (editors.includes(editor) ? editors : [...editors, editor]));
    setActive(editor);
  };

  const close = (editor: HabitFormEditor) => {
    setOpenEditors((editors) => editors.filter((open) => open !== editor));
    setActive((current) => (current === editor ? undefined : current));
  };

  const slot = (editor: HabitFormEditor): FieldEditorSlot => ({
    container,
    isOpen: openEditors.includes(editor),
    isActive: active === editor,
    open: () => open(editor),
    close: () => close(editor),
  });

  return {
    setSidebar,
    isSidebarShown: container !== undefined && active !== undefined,
    slot,
  };
};
