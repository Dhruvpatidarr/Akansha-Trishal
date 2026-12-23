import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, Clock, MapPin, X } from 'lucide-react';
import type { WeddingFunction } from '../config/wedding';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface FunctionDetailsProps {
  fn: WeddingFunction | null;
  onClose: () => void;
  onViewVenue: () => void;
}

export function FunctionDetails({
  fn,
  onClose,
  onViewVenue,
}: FunctionDetailsProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useFocusTrap({
    active: fn !== null,
    containerRef: sheetRef,
    initialFocusRef: closeBtnRef,
    restoreFocus: true,
  });

  useEffect(() => {
    if (!fn) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [fn, onClose]);

  if (!fn) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fn-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet" ref={sheetRef} tabIndex={-1}>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close function details"
        >
          <X size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>

        <span className="fn-card__meta-badge">Celebration {fn.number}</span>
        <h3 id="fn-modal-title" className="fn-card__title">
          {fn.name}
        </h3>
        <p className="fn-card__hindi devanagari">{fn.hindiName}</p>

        <div className="fn-card__datetime">
          <span className="fn-card__datetime-item">
            <Calendar size={14} strokeWidth={1.6} className="fn-card__datetime-icon" aria-hidden="true" />
            <span>
              {fn.date} | {fn.day}
            </span>
          </span>
          <span className="fn-card__datetime-item">
            <Clock size={14} strokeWidth={1.6} className="fn-card__datetime-icon" aria-hidden="true" />
            <span>{fn.time}</span>
          </span>
          <span className="fn-card__datetime-item">
            <MapPin size={14} strokeWidth={1.6} className="fn-card__datetime-icon" aria-hidden="true" />
            <span>{fn.venue}</span>
          </span>
        </div>

        <div className="modal-sheet__paragraphs">
          {fn.descriptionParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="fn-card__dress">
          <div className="fn-card__dress-header">
            <span className="fn-card__dress-label">Dress Code</span>
            <span className="fn-card__swatches" aria-hidden="true">
              {fn.dressCodeSwatches.map((hex) => (
                <span
                  key={hex}
                  className="fn-card__swatch"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </span>
          </div>
          <p className="fn-card__dress-value">{fn.dressCode}</p>
        </div>

        <p className="modal-sheet__visual">
          <strong>Visual Theme</strong>
          {fn.visualNote}
        </p>

        <div className="modal-sheet__actions">
          <button
            type="button"
            className="btn btn--solid btn--sm"
            onClick={() => {
              onClose();
              onViewVenue();
            }}
          >
            <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>View Venue</span>
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
