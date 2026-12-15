'use client';

import {type ReactNode, type RefObject, useEffect} from 'react';

import Dialog from '@/components/molecules/Dialog';
import Popover from '@/components/molecules/Popover';
import SidePanel from '@/components/molecules/SidePanel';
import {POPOVER_QUERY} from '@/shared/constants/media-queries';
import {useMediaQuery} from '@/shared/hooks/useMediaQuery';
import type {IDockedPanel} from '@/shared/types/side-panel';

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
  docked?: IDockedPanel;
}) => {
  const isDesktop = useMediaQuery(POPOVER_QUERY);
  const isDocked = docked !== undefined;

  // Switching variants remounts the children, so isDesktop must re-run this to restore focus.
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
