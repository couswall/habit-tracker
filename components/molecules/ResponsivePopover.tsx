'use client';

import {type ReactNode, type RefObject, useEffect} from 'react';

import Dialog from '@/components/molecules/Dialog';
import Popover from '@/components/molecules/Popover';
import SidePanel, {type DockedPanel} from '@/components/molecules/SidePanel';
import {useMediaQuery} from '@/shared/hooks/useMediaQuery';

const DESKTOP_QUERY = '(min-width: 640px)';

// An anchored Popover on wider screens and a bottom-sheet Dialog on narrow ones, or a
// SidePanel when docked into a container the caller provides.
const ResponsivePopover = ({
  title,
  closeLabel,
  popoverClassName,
  showPopoverHeader,
  sheetClassName,
  initialFocusRef,
  children,
  actions,
  onClose,
  onBack,
  backLabel,
  docked,
}: {
  title: string;
  closeLabel: string;
  popoverClassName: string;
  showPopoverHeader?: boolean;
  sheetClassName?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  backLabel?: string;
  docked?: DockedPanel;
}) => {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const isDocked = docked !== undefined;

  // Switching variants remounts the children, so focus is restored on every switch.
  // Child components that focus themselves when they mount, such as the steps of a flow,
  // can leave initialFocusRef out.
  // A SidePanel manages its own focus.
  useEffect(() => {
    if (!isDocked) initialFocusRef?.current?.focus();
  }, [isDesktop, initialFocusRef, isDocked]);

  if (docked) {
    return (
      <SidePanel
        title={title}
        closeLabel={closeLabel}
        actions={actions}
        initialFocusRef={initialFocusRef}
        onClose={onClose}
        onBack={onBack}
        backLabel={backLabel}
        {...docked}
      >
        {children}
      </SidePanel>
    );
  }

  const content = (
    <>
      {children}
      {actions && (
        <div className="mt-3 flex items-center justify-end gap-2 border-t border-border-light pt-3">
          {actions}
        </div>
      )}
    </>
  );

  if (isDesktop) {
    return (
      <Popover
        title={title}
        closeLabel={closeLabel}
        showHeader={showPopoverHeader}
        className={popoverClassName}
        onClose={onClose}
        onBack={onBack}
        backLabel={backLabel}
      >
        {content}
      </Popover>
    );
  }

  return (
    <Dialog
      variant="sheet"
      title={title}
      closeLabel={closeLabel}
      onClose={onClose}
      onBack={onBack}
      backLabel={backLabel}
    >
      <div className={sheetClassName}>{content}</div>
    </Dialog>
  );
};

export default ResponsivePopover;
