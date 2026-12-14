import { useEffect } from 'react';

/**
 * Calls `handler` when a click happens outside the element held by `ref`.
 * Only listens while `enabled` is true.
 */
export default function useClickOutside(ref, handler, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    function onPointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) handler();
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') handler();
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, handler, enabled]);
}
