import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../config/gallery';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: (finalIndex: number) => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChange,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useFocusTrap({
    active: activeIndex !== null,
    containerRef: dialogRef,
    initialFocusRef: closeBtnRef,
    // PreWeddingGallery restores focus explicitly to the final viewed thumbnail
    restoreFocus: false,
  });

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose(activeIndex);
      } else if (event.key === 'ArrowRight') {
        onChange((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onChange((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onChange, onClose, photos.length]);

  // Preload immediate adjacent original photographs without fetching all 15 upfront
  useEffect(() => {
    if (activeIndex === null || photos.length <= 1) return;
    const prevIdx = (activeIndex - 1 + photos.length) % photos.length;
    const nextIdx = (activeIndex + 1) % photos.length;
    const preloads = [photos[prevIdx], photos[nextIdx]].map((item) => {
      const img = new Image();
      img.src = item.src;
      return img;
    });
    return () => {
      preloads.forEach((img) => {
        img.src = '';
      });
    };
  }, [activeIndex, photos]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];
  const goPrev = () => onChange((activeIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChange((activeIndex + 1) % photos.length);
  const handleDismiss = () => onClose(activeIndex);

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleDismiss();
      }}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest('button')) return;
        swipeStartX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (swipeStartX.current === null) return;
        const dx = event.clientX - swipeStartX.current;
        swipeStartX.current = null;
        if (dx <= -48) goNext();
        else if (dx >= 48) goPrev();
      }}
    >
      <div className="lightbox__topbar">
        <span className="sr-only" role="status" aria-live="polite">
          Photo {activeIndex + 1} of {photos.length}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close lightbox__close"
          onClick={handleDismiss}
          aria-label="Close photo lightbox"
        >
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={goPrev}
          aria-label="Previous photo"
        >
          <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>

        {failedSrc === photo.src ? (
          <div className="lightbox__fallback">Unable to load photograph.</div>
        ) : (
          <img
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="lightbox__img"
            onError={() => setFailedSrc(photo.src)}
          />
        )}

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={goNext}
          aria-label="Next photo"
        >
          <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
