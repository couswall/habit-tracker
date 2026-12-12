'use client';

import {type ReactNode, type RefObject, useEffect} from 'react';

import Dialog from '@/components/molecules/Dialog';
import Popover from '@/components/molecules/Popover';
import {useMediaQuery} from '@/shared/hooks/useMediaQuery';

const DESKTOP_QUERY = '(min-width: 640px)';

// An anchored Popover on wider screens and a bottom-sheet Dialog on narrow ones.
const ResponsivePopover = ({
  title,
  closeLabel,
  popoverClassName,
  showPopoverHeader,
  sheetClassName,
  initialFocusRef,
  children,
  onClose,
  onBack,
  backLabel,
}: {
  title: string;
  closeLabel: string;
  popoverClassName: string;
  showPopoverHeader?: boolean;
  sheetClassName?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  backLabel?: string;
}) => {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  // Switching variants remounts the children, so focus is restored on every switch.
  // Child components that focus themselves when they mount, such as the steps of a flow,
  // can leave initialFocusRef out.
  useEffect(() => {
    initialFocusRef?.current?.focus();
  }, [isDesktop, initialFocusRef]);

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
        {children}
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
      <div className={sheetClassName}>{children}</div>
    </Dialog>
  );
};

export default ResponsivePopover;
