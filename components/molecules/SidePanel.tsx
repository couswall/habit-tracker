'use client';

import {type ReactNode, type RefObject, useEffect, useId, useLayoutEffect, useRef} from 'react';

import Button from '@/components/atoms/Button';
import ArrowLeftIcon from '@/components/atoms/icons/ArrowLeftIcon';
import CloseIcon from '@/components/atoms/icons/CloseIcon';
import type {IDockedPanel} from '@/shared/types/side-panel';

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
}: IDockedPanel & {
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

  // A layout effect captures the opener before the content's mount effects move focus.
  // On cleanup, focus may already belong to another field's trigger, so leave it there.
  useLayoutEffect(() => {
    if (hidden) return;
    const opener = document.activeElement;
    const panel = panelRef.current;
    return () => {
      if (!panel?.contains(document.activeElement)) return;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [hidden]);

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
