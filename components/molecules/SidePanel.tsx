'use client';

import {type ReactNode, type RefObject, useEffect, useId, useLayoutEffect, useRef} from 'react';

import Button from '@/components/atoms/Button';
import ArrowLeftIcon from '@/components/atoms/icons/ArrowLeftIcon';
import CloseIcon from '@/components/atoms/icons/CloseIcon';

export interface DockedPanel {
  hidden: boolean;
  meta?: ReactNode;
}

// A non-modal editing panel that fills its nearest positioned ancestor. It stays mounted
// while hidden, so a draft survives while another panel is shown. Escape closes it, or
// steps back, without reaching an enclosing dialog, and closing returns focus to the opener.
const SidePanel = ({
  title,
  closeLabel,
  hidden,
  meta,
  actions,
  initialFocusRef,
  children,
  onClose,
  onBack,
  backLabel = 'Back',
}: DockedPanel & {
  title: string;
  closeLabel: string;
  actions?: ReactNode;
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  backLabel?: string;
}) => {
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);

  // Captures the opener each time the panel is shown. Focus goes back only when it is
  // still inside the panel, not when another field's trigger took it.
  useLayoutEffect(() => {
    if (hidden) return;
    const opener = document.activeElement;
    const panel = panelRef.current;
    return () => {
      if (!panel?.contains(document.activeElement)) return;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [hidden]);

  // Content that focuses itself when it mounts runs first and wins.
  useEffect(() => {
    const panel = panelRef.current;
    if (hidden || !panel || panel.contains(document.activeElement)) return;
    (initialFocusRef?.current ?? panel).focus();
  }, [hidden, initialFocusRef]);

  return (
    <section
      ref={panelRef}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      hidden={hidden}
      className="absolute inset-0 flex flex-col rounded-2xl border border-border-light bg-surface-inset p-7 outline-none"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        (onBack ?? onClose)();
      }}
    >
      <header className="mb-4 flex shrink-0 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-1">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              size="small-icon"
              shape="round"
              aria-label={backLabel}
              className="-ml-1.5"
              onClick={onBack}
            >
              <ArrowLeftIcon className="size-4" />
            </Button>
          )}
          <h2 id={titleId} className="truncate text-base font-semibold">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {meta}
          <Button
            type="button"
            variant="ghost"
            size="small-icon"
            shape="round"
            aria-label={closeLabel}
            className="-mr-1.5"
            onClick={onClose}
          >
            <CloseIcon className="size-4" />
          </Button>
        </div>
      </header>
      <div className="dialog-scroll -mx-1 min-h-0 flex-1 overflow-y-auto px-1">{children}</div>
      {actions && (
        <footer className="mt-4 flex shrink-0 items-center justify-end gap-2 border-t border-border-light pt-4">
          {actions}
        </footer>
      )}
    </section>
  );
};

export default SidePanel;
