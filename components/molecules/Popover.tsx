'use client';

import {type ReactNode, useEffect, useEffectEvent, useRef} from 'react';

import Button from '@/components/atoms/Button';
import CloseIcon from '@/components/atoms/icons/CloseIcon';

const FOCUSABLE = 'input, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

// A modal popover anchored to the nearest positioned ancestor. It is not a Dialog
// because showModal() moves content to the top layer, which loses the anchoring.
// The scrim blocks outside clicks, Tab stays inside, Escape is captured so it closes
// only the popover and not an enclosing dialog, and focus returns to the opener.
const Popover = ({
  title,
  closeLabel,
  showHeader = false,
  className,
  children,
  onClose,
}: {
  title: string;
  closeLabel: string;
  showHeader?: boolean;
  className: string;
  children: ReactNode;
  onClose: () => void;
}) => {
  const popoverRef = useRef<HTMLElement>(null);

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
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

  useEffect(() => {
    const opener = document.activeElement;
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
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
            <h2 className="text-sm font-semibold">{title}</h2>
            <Button
              type="button"
              variant="ghost"
              size="small-round-icon"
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
