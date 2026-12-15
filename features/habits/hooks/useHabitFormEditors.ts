import {useState} from 'react';

import {SIDEBAR_QUERY} from '@/features/habits/constants/habit-form.editors';
import type {HabitFormEditor, IFieldEditorSlot} from '@/features/habits/types';
import {useMediaQuery} from '@/shared/hooks/useMediaQuery';

export const useHabitFormEditors = () => {
  const isSidebarAvailable = useMediaQuery(SIDEBAR_QUERY);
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

  const slot = (editor: HabitFormEditor): IFieldEditorSlot => ({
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
