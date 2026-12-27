import { useEffect } from 'react';

// Set inert on the root container and restore focus on close
export const useFocusLock = (isOpen, rootId = 'root') => {
  useEffect(() => {
    if (!isOpen) return;

    const root = document.getElementById(rootId);
    const previousActiveElement = document.activeElement;

    if (root) {
      root.inert = true;
    }

    return () => {
      if (root) {
        root.inert = false;
      }
      // Restore focus to the element that opened the overlay
      previousActiveElement?.focus?.();
    };
  }, [isOpen, rootId]);
};