import { useCallback, useEffect, useRef } from 'react';

interface UseScrollToFocusOptions {
  /** Scroll target vertical offset in pixels (defaults to top of page). */
  top?: number;
  /** Delay in ms before focusing after smooth scroll begins. */
  focusDelayMs?: number;
}

/**
 * Reusable hook that scrolls smoothly to a section (or top of page) and
 * focuses the target element, respecting `prefers-reduced-motion` and
 * cleaning up pending timers on unmount or repeated triggers.
 */
export function useScrollToFocus<T extends HTMLElement>({
  top = 0,
  focusDelayMs = 320,
}: UseScrollToFocusOptions = {}) {
  const targetRef = useRef<T>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scrollAndFocus = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (prefersReducedMotion || focusDelayMs === 0) {
      targetRef.current?.focus({ preventScroll: true });
      return;
    }

    timerRef.current = window.setTimeout(() => {
      targetRef.current?.focus({ preventScroll: true });
      timerRef.current = null;
    }, focusDelayMs);
  }, [focusDelayMs, top]);

  return { targetRef, scrollAndFocus };
}
