import React, { useEffect, useRef, useState } from 'react';
import { getCssDurationMs, prefersReducedMotion } from '../utils/motion';

interface MotionModalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  maxWidthClass?: string;
  panelClassName?: string;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export const MotionModal: React.FC<MotionModalProps> = ({
  isOpen,
  onClose,
  ariaLabelledBy,
  maxWidthClass = 'max-w-lg',
  panelClassName = 'p-6',
  children,
}) => {
  const [rendered, setRendered] = useState(isOpen);
  const [phase, setPhase] = useState<'open' | 'closing' | 'idle'>(isOpen ? 'open' : 'idle');
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    let rafId = 0;
    let rafId2 = 0;
    let closeTimer = 0;

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setRendered(true);

      if (prefersReducedMotion()) {
        setPhase('open');
      } else {
        setPhase('idle');
        rafId = window.requestAnimationFrame(() => {
          rafId2 = window.requestAnimationFrame(() => {
            setPhase('open');
          });
        });
      }
    } else if (rendered) {
      if (prefersReducedMotion()) {
        setPhase('idle');
        setRendered(false);
      } else {
        setPhase('closing');
        const closeMs = getCssDurationMs('--modal-close-dur', 150);
        closeTimer = window.setTimeout(() => {
          setPhase('idle');
          setRendered(false);
        }, closeMs);
      }
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (rafId2) window.cancelAnimationFrame(rafId2);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [isOpen, rendered]);

  // Body scroll lock, initial focus placement, focus trap, Escape dismiss, and focus restoration
  useEffect(() => {
    if (!rendered || !isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        panel.focus();
      }
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          panel.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (active === first || !panel.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      const prevEl = previousFocusRef.current;
      if (prevEl && typeof prevEl.focus === 'function' && document.contains(prevEl)) {
        prevEl.focus();
      }
    };
  }, [rendered, isOpen]);

  if (!rendered) return null;

  const stateClass =
    phase === 'open' ? 'is-open' : phase === 'closing' ? 'is-closing' : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      onClick={onClose}
      className={`t-backdrop ${stateClass} fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#012041]/82 backdrop-blur-md`}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`t-modal ${stateClass} w-full ${maxWidthClass} rounded-2xl erth-glass erth-generative-surface ${panelClassName} outline-none`}
      >
        {children}
      </div>
    </div>
  );
};
