'use client';

import {type ReactNode, useId, useLayoutEffect, useRef} from 'react';

import Button from '@/components/atoms/Button';
import ArrowLeftIcon from '@/components/atoms/icons/ArrowLeftIcon';
import CloseIcon from '@/components/atoms/icons/CloseIcon';

const variants = {
  fullscreen: {
    dialog:
      'inset-0 m-auto h-dvh max-h-dvh max-w-none sm:h-fit sm:max-h-[calc(100dvh-2rem)] sm:max-w-md sm:rounded-2xl sm:border sm:border-border-light sm:shadow-2xl',
    content: 'h-full',
    title: 'text-xl',
    dismissOnBackdrop: false,
  },
  sheet: {
    dialog:
      'inset-x-0 top-auto bottom-0 mx-auto my-0 h-auto max-h-[85dvh] max-w-md rounded-t-2xl border border-b-0 border-border-light shadow-[0_24px_60px_rgb(0_0_0/45%)] sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:max-w-[26.25rem] sm:rounded-2xl sm:border-b',
    content: 'h-auto',
    title: 'text-lg',
    dismissOnBackdrop: true,
  },
};

const Dialog = ({
  title,
  description,
  children,
  actions,
  onClose,
  onBack,
  backLabel = 'Back',
  closeLabel = 'Close',
  variant = 'fullscreen',
  busy = false,
  className = '',
}: {
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  backLabel?: string;
  closeLabel?: string;
  variant?: keyof typeof variants;
  busy?: boolean;
  className?: string;
}) => {
  const titleId = useId();
  const descriptionId = titleId + '-description';
  const dialog = useRef<HTMLDialogElement>(null);
  const styles = variants[variant];
  // Escape and backdrop clicks step back when the dialog is a step in a flow.
  const dismiss = onBack ?? onClose;

  // A layout effect runs before the content's mount effects, so content can move focus
  // after showModal() sets the default, and the opener is captured before that.
  useLayoutEffect(() => {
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
        if (!busy) dismiss();
      }}
      onClick={(event) => {
        if (styles.dismissOnBackdrop && event.target === event.currentTarget && !busy) dismiss();
      }}
      className={`fixed w-full overflow-hidden bg-background text-text-primary backdrop:bg-backdrop/95 ${styles.dialog} ${className}`}
    >
      <div className={`flex max-h-[inherit] flex-col ${styles.content}`}>
        <header className="flex shrink-0 items-start justify-between gap-4 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6 sm:px-7 sm:pt-7">
          <div className="flex min-w-0 items-start gap-2">
            {onBack && (
              <Button
                type="button"
                size="icon"
                shape="round"
                variant="ghost"
                aria-label={backLabel}
                className="-mt-1 -ml-2 sm:hidden"
                disabled={busy}
                onClick={onBack}
              >
                <ArrowLeftIcon className="size-5" />
              </Button>
            )}
            <div className="min-w-0">
              <h1 id={titleId} className={`font-bold tracking-tight ${styles.title}`}>
                {title}
              </h1>
              {description && (
                <p id={descriptionId} className="mt-1 text-sm text-text-secondary">
                  {description}
                </p>
              )}
            </div>
          </div>
          <Button
            type="button"
            size="icon"
            shape="round"
            variant="ghost"
            aria-label={closeLabel}
            className="-mt-1 -mr-2"
            disabled={busy}
            onClick={onClose}
          >
            <CloseIcon className="size-5" />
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
