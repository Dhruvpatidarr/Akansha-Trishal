import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  /** Whether observation is active (e.g. false while container is sealed/collapsed). */
  enabled?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Triggers a section's entrance animation ONCE when it has actually entered
 * the reading viewport. Never attaches while `enabled` is false so sections
 * sealed inside a collapsed container cannot falsely trigger before the
 * visitor scrolls to them.
 */
export function useInView<T extends HTMLElement>({
  enabled = true,
  threshold = 0.22,
  rootMargin = '0px 0px -14% 0px',
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!enabled || inView) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    // Wait two animation frames after enabling so layout/unfold measurements settle
    const rafId = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setInView(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold, rootMargin },
      );
      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [enabled, inView, threshold, rootMargin]);

  return { ref, inView };
}
