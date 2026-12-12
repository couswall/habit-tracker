'use client';

import {type ReactNode, useEffect, useEffectEvent, useLayoutEffect, useRef} from 'react';

import Button from '@/components/atoms/Button';
import ArrowLeftIcon from '@/components/atoms/icons/ArrowLeftIcon';
import CloseIcon from '@/components/atoms/icons/CloseIcon';

const FOCUSABLE = 'input, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

// A modal popover anchored to the nearest positioned ancestor. It is not a Dialog
// because showModal() moves content to the top layer, which loses the anchoring.
// The scrim blocks outside clicks, Tab stays inside, Escape is captured so it closes
// only the popover and not an enclosing dialog, and focus returns to the opener.
// With onBack the popover is a step in a flow: the header shows a back button and
// Escape steps back instead of closing.
const Popover = ({
  title,
  closeLabel,
  showHeader = false,
  className,
  children,
  onClose,
  onBack,
  backLabel = 'Back',
}: {
  title: string;
  closeLabel: string;
  showHeader?: boolean;
  className: string;
  children: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  backLabel?: string;
}) => {
  const popoverRef = useRef<HTMLElement>(null);

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      (onBack ?? onClose)();
      return;
    }

    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      popoverRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
    );
    const first = focusable.at(0);
    const last = focusable.at(-1);
    if (first === undefined || last === undefined) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // A layout effect captures the opener before the content's mount effects move focus.
  useLayoutEffect(() => {
    const opener = document.activeElement;
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  // An enclosing scroll area clips the popover, so scroll it into view whenever its
  // size changes, such as when a flow moves to a taller step.
  useEffect(() => {
    const popover = popoverRef.current;
    if (!popover) return;
    const observer = new ResizeObserver(() => popover.scrollIntoView({block: 'nearest'}));
    observer.observe(popover);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* With a header, its close button is the accessible one and the scrim is pointer-only. */}
      <button
        type="button"
        aria-label={showHeader ? undefined : closeLabel}
        aria-hidden={showHeader || undefined}
        tabIndex={-1}
        className="fixed inset-0 z-30 bg-transparent"
        onClick={onClose}
      />
      <section
        ref={popoverRef}
        aria-label={title}
        role="dialog"
        aria-modal="true"
        className={`absolute top-full z-40 mt-2 overflow-hidden border border-border-light bg-surface-inset shadow-[0_18px_40px_rgba(0,0,0,0.65)] ${className}`}
      >
        {showHeader && (
          <header className="mb-2 flex items-center justify-between">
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
              <h2 className="text-sm font-semibold">{title}</h2>
            </div>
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
          </header>
        )}
        {children}
      </section>
    </>
  );
};

export default Popover;
