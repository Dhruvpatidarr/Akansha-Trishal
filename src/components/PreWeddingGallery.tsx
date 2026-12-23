import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PHOTOS } from '../config/gallery';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WEDDING_CONTENT } from '../config/wedding';
import { GoldDivider } from './GoldDivider';
import { Lightbox } from './Lightbox';

interface PreWeddingGalleryProps {
  revealsEnabled: boolean;
}

export function PreWeddingGallery({ revealsEnabled }: PreWeddingGalleryProps) {
  const { ref, inView } = useInView<HTMLElement>({
    enabled: revealsEnabled,
    threshold: 0.16,
  });
  const reducedMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const savedScrollLeftRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = scrollerRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      el.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction * amount,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleOpen = (index: number) => {
    savedScrollLeftRef.current = scrollerRef.current?.scrollLeft ?? 0;
    setActiveIndex(index);
  };

  const handleClose = useCallback(
    (finalIndex: number) => {
      setActiveIndex(null);
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current;
        if (el) {
          el.scrollLeft = savedScrollLeftRef.current;
          const targetBtn = itemRefs.current[finalIndex];
          if (targetBtn) {
            targetBtn.focus({ preventScroll: true });
            const elRect = el.getBoundingClientRect();
            const btnRect = targetBtn.getBoundingClientRect();
            if (btnRect.left < elRect.left || btnRect.right > elRect.right) {
              targetBtn.scrollIntoView({
                behavior: reducedMotion ? 'auto' : 'smooth',
                inline: 'center',
                block: 'nearest',
              });
            }
          }
        }
        updateScrollButtons();
      });
    },
    [reducedMotion, updateScrollButtons],
  );

  return (
    <section
      id="gallery"
      ref={ref}
      className="section gallery section-seam"
      aria-labelledby="gallery-heading"
    >
      <div className={`gallery__header section-header reveal${inView ? ' is-visible' : ''}`}>
        <p className="eyebrow">Moments</p>
        <h2 id="gallery-heading" className="section-title">
          {WEDDING_CONTENT.gallery.heading}
        </h2>
        <GoldDivider variant="compact" />
        <p className="section-lead">{WEDDING_CONTENT.gallery.lead}</p>
        <p className="section-lead section-lead--tight">
          {WEDDING_CONTENT.gallery.sub}
        </p>
      </div>

      <div
        className={`gallery__shell reveal reveal--delay-1${inView ? ' is-visible' : ''}`}
      >
        <div
          ref={scrollerRef}
          className="gallery__scroller"
          role="region"
          aria-label="Wedding photo gallery"
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type="button"
              className="gallery__item"
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              onClick={() => handleOpen(index)}
              aria-label={`Enlarge ${photo.alt}`}
            >
              {failedIds[photo.id] ? (
                <span className="gallery__fallback">Unavailable</span>
              ) : (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="gallery__img"
                  width={photo.width}
                  height={photo.height}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                  }
                />
              )}
            </button>
          ))}
        </div>

        <div className="gallery__controls">
          <button
            type="button"
            className="carousel__nav-btn"
            onClick={() => scrollByStep(-1)}
            disabled={!canPrev}
            aria-label="Scroll gallery left"
          >
            <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <span className="gallery__hint">Swipe or use arrows · Select any photo to view full size</span>

          <button
            type="button"
            className="carousel__nav-btn"
            onClick={() => scrollByStep(1)}
            disabled={!canNext}
            aria-label="Scroll gallery right"
          >
            <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      <Lightbox
        photos={GALLERY_PHOTOS}
        activeIndex={activeIndex}
        onClose={handleClose}
        onChange={setActiveIndex}
      />
    </section>
  );
}
