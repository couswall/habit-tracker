'use client';

import {type ReactNode, useEffect, useId, useRef} from 'react';

import Button from '@/components/atoms/Button';

const Dialog = ({
  title,
  description,
  children,
  actions,
  onClose,
  busy = false,
  className = '',
}: {
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  busy?: boolean;
  className?: string;
}) => {
  const titleId = useId();
  const descriptionId = titleId + '-description';
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      className={`fixed inset-0 m-auto h-dvh max-h-dvh w-full max-w-none overflow-hidden bg-background text-text-primary backdrop:bg-backdrop/95 sm:h-fit sm:max-h-[calc(100dvh-2rem)] sm:max-w-md sm:rounded-2xl sm:border sm:border-border-light sm:shadow-2xl ${className}`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <header className="flex shrink-0 items-start justify-between gap-4 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6 sm:px-7 sm:pt-7">
          <div>
            <h1 id={titleId} className="text-xl font-bold tracking-tight">
              {title}
            </h1>
            {description && (
              <p id={descriptionId} className="mt-1 text-sm text-text-secondary">
                {description}
              </p>
            )}
          </div>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Close"
            className="-mt-1 -mr-2 rounded-full"
            disabled={busy}
            onClick={onClose}
          >
            <span
              aria-hidden="true"
              className="grid size-5 place-items-center before:col-start-1 before:row-start-1 before:h-0.5 before:w-4 before:rotate-45 before:rounded-full before:bg-current after:col-start-1 after:row-start-1 after:h-0.5 after:w-4 after:-rotate-45 after:rounded-full after:bg-current"
            />
          </Button>
        </header>
        <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 sm:px-7 sm:pb-3">
          {children}
        </div>
        {actions && (
          <footer className="flex shrink-0 flex-wrap justify-end gap-3 border-t border-border-light px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:border-t-0 sm:px-7 sm:pt-2 sm:pb-7">
            {actions}
          </footer>
        )}
      </div>
    </dialog>
  );
};

export default Dialog;
