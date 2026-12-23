import { ArrowUp } from 'lucide-react';
import { WEDDING_CONTENT } from '../config/wedding';

export function BackToTop() {
  const handleScrollTop = () => {
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      className="btn btn--outline btn--sm"
      onClick={handleScrollTop}
    >
      <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
      <span>{WEDDING_CONTENT.thankYou.backToTopLabel}</span>
    </button>
  );
}
