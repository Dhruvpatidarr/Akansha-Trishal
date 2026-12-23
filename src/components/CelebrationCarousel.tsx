import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_CONTENT, type WeddingFunction } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FunctionCard } from './FunctionCard';
import { FunctionDetails } from './FunctionDetails';
import { GoldDivider } from './GoldDivider';

const AUTOPLAY_MS = 5500;
const DRAG_THRESHOLD_PX = 8;

interface CelebrationCarouselProps {
  revealsEnabled: boolean;
  onViewVenue: () => void;
}

function rubberband(overshoot: number, dimension: number, constant = 0.45): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

export function CelebrationCarousel({
  revealsEnabled,
  onViewVenue,
}: CelebrationCarouselProps) {
  const functions = WEDDING_CONTENT.celebrations.functions;
  const count = functions.length;

  const { ref: sectionRef, inView } = useInView<HTMLElement>({
    enabled: revealsEnabled,
    threshold: 0.16,
  });
  const reducedMotion = useReducedMotion();

  // Single authoritative shared index & cycle counter driving all 3 cards together
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleId, setCycleId] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [selectedFn, setSelectedFn] = useState<WeddingFunction | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );
  const [dragOffset, setDragOffset] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const firstSlideRef = useRef<HTMLDivElement | null>(null);
  const lastInputWasKeyboardRef = useRef(false);
  const closingModalRef = useRef(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'Tab' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight' ||
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown'
      ) {
        lastInputWasKeyboardRef.current = true;
      }
    };
    const onPointerDown = () => {
      lastInputWasKeyboardRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  // Pointer drag state kept in ref so updates stay 1:1 without stale closures
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    committed: boolean;
    rejected: boolean;
    samples: Array<{ x: number; t: number }>;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    committed: false,
    rejected: false,
    samples: [],
  });

  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.hidden);
      if (!document.hidden) {
        setCycleId((id) => id + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const measure = useCallback(() => {
    const vp = viewportRef.current;
    const slide = firstSlideRef.current;
    if (!vp || !slide) return;
    setViewportWidth(vp.getBoundingClientRect().width);
    setSlideWidth(slide.getBoundingClientRect().width);
  }, []);

  useLayoutEffect(() => {
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (firstSlideRef.current) observer.observe(firstSlideRef.current);
    return () => observer.disconnect();
  }, [measure]);

  const resetCycle = useCallback(() => {
    setCycleId((id) => id + 1);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const wrapped = ((index % count) + count) % count;
      setActiveIndex(wrapped);
      resetCycle();
    },
    [count, resetCycle],
  );

  // Observe the actual #celebrations section so autoplay only runs while it is meaningfully visible
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSectionVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.32, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      setIsSectionVisible(false);
    };
  }, [sectionRef]);

  // One authoritative pause flag shared between JS timer and CSS progress bar
  const isAutoplayPaused =
    !isSectionVisible ||
    reducedMotion ||
    isTabHidden ||
    isHovered ||
    isKeyboardFocused ||
    isDragging ||
    selectedFn !== null;

  // Whenever autoplay resumes from a pause, restart both timer & indicator from 0 together
  const wasPausedRef = useRef(isAutoplayPaused);
  useEffect(() => {
    if (wasPausedRef.current && !isAutoplayPaused) {
      setCycleId((id) => id + 1);
    }
    wasPausedRef.current = isAutoplayPaused;
  }, [isAutoplayPaused]);

  // Single shared timeout for the active cycle — guaranteed zero duplicate timers or drift
  useEffect(() => {
    if (isAutoplayPaused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % count);
      setCycleId((id) => id + 1);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [isAutoplayPaused, count, cycleId]);

  const handleCloseDetails = useCallback(() => {
    closingModalRef.current = true;
    lastInputWasKeyboardRef.current = false;
    setSelectedFn(null);
    setIsKeyboardFocused(false);
    window.setTimeout(() => {
      closingModalRef.current = false;
    }, 80);
  }, []);

  // Compute centered track translation so all 3 slides always move together
  const baseTranslateX =
    viewportWidth > 0 && slideWidth > 0
      ? (viewportWidth - slideWidth) / 2 - activeIndex * slideWidth
      : 0;

  const translateX = baseTranslateX + dragOffset;

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if ((event.target as HTMLElement).closest('button, a')) return;
    if (dragRef.current.active) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      committed: false,
      rejected: false,
      samples: [{ x: event.clientX, t: performance.now() }],
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== event.pointerId || d.rejected) return;

    const dx = event.clientX - d.startX;
    const dy = event.clientY - d.startY;

    if (!d.committed) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX && Math.abs(dy) < DRAG_THRESHOLD_PX) {
        return;
      }
      if (Math.abs(dy) > Math.abs(dx)) {
        d.rejected = true;
        return;
      }
      d.committed = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const now = performance.now();
    d.samples.push({ x: event.clientX, t: now });
    if (d.samples.length > 6) d.samples.shift();

    let applied = dx;
    if ((activeIndex === 0 && dx > 0) || (activeIndex === count - 1 && dx < 0)) {
      applied = Math.sign(dx) * rubberband(Math.abs(dx), Math.max(slideWidth, 280));
    }

    setDragOffset(applied);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== event.pointerId) return;

    if (d.committed) {
      const dx = event.clientX - d.startX;
      let velocityPxPerSec = 0;
      if (d.samples.length >= 2) {
        const first = d.samples[0];
        const last = d.samples[d.samples.length - 1];
        const dt = Math.max(16, last.t - first.t);
        velocityPxPerSec = ((last.x - first.x) / dt) * 1000;
      }

      const decel = 0.992;
      const projected = dx + ((velocityPxPerSec / 1000) * decel) / (1 - decel);
      const threshold = Math.max(60, slideWidth * 0.22);

      if (projected <= -threshold && activeIndex < count - 1) {
        goTo(activeIndex + 1);
      } else if (projected >= threshold && activeIndex > 0) {
        goTo(activeIndex - 1);
      } else {
        resetCycle();
      }

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }

    dragRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      committed: false,
      rejected: false,
      samples: [],
    };
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      id="celebrations"
      ref={sectionRef}
      className="section celebrations section-seam"
      aria-labelledby="celebrations-heading"
    >
      <div className={`celebrations__header section-header reveal${inView ? ' is-visible' : ''}`}>
        <p className="eyebrow">Two Days · Three Occasions</p>
        <h2 id="celebrations-heading" className="section-title">
          {WEDDING_CONTENT.celebrations.heading}
        </h2>
        <GoldDivider variant="compact" />
        <p className="section-lead">{WEDDING_CONTENT.celebrations.intro}</p>
        <p className="section-lead section-lead--tight">
          {WEDDING_CONTENT.celebrations.subIntro}
        </p>
      </div>

      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Wedding functions"
        data-active-index={activeIndex}
        data-section-visible={isSectionVisible ? 'true' : 'false'}
        data-autoplay-paused={isAutoplayPaused ? 'true' : 'false'}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => {
          // Pause only when the user actually navigates via keyboard (Tab/Arrows),
          // not after mouse clicking arrows or returning focus on modal close.
          if (lastInputWasKeyboardRef.current && !closingModalRef.current) {
            setIsKeyboardFocused(true);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setIsKeyboardFocused(false);
          }
        }}
      >
        <div
          ref={viewportRef}
          className={`carousel__viewport${isDragging ? ' is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className="carousel__track"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
              transition:
                isDragging || reducedMotion
                  ? 'none'
                  : 'transform 540ms cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          >
            {functions.map((fn, idx) => (
              <div
                key={fn.id}
                ref={idx === 0 ? firstSlideRef : undefined}
                className={`carousel__slide${idx === activeIndex ? ' is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${count}: ${fn.name}`}
              >
                <FunctionCard
                  fn={fn}
                  onViewDetails={setSelectedFn}
                  onViewVenue={onViewVenue}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="carousel__controls">
          <button
            type="button"
            className="carousel__nav-btn"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous celebration"
          >
            <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <div className="carousel__dots" role="tablist" aria-label="Choose celebration">
            {functions.map((fn, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={fn.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${fn.name}`}
                  className={`carousel__dot${isActive ? ' is-active' : ''}`}
                  onClick={() => goTo(idx)}
                >
                  <span
                    key={isActive ? `${fn.id}-${cycleId}` : fn.id}
                    className={`carousel__dot-fill${
                      isActive
                        ? reducedMotion
                          ? ' is-static'
                          : isAutoplayPaused
                            ? ' is-paused'
                            : ' is-running'
                        : ''
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel__nav-btn"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next celebration"
          >
            <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      <FunctionDetails
        fn={selectedFn}
        onClose={handleCloseDetails}
        onViewVenue={onViewVenue}
      />
    </section>
  );
}
