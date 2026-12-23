import { useEffect, useRef, useState } from 'react';
import { WEDDING_CONTENT } from '../config/wedding';
import { useCountdown } from '../hooks/useCountdown';

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

interface CountdownProps {
  /** Ensures visual ticking cannot start while the invitation is still sealed. */
  isOpened: boolean;
}

export function Countdown({ isOpened }: CountdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !isOpened) {
      setInViewport(false);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      setInViewport(false);
    };
  }, [isOpened]);

  const isTicking = isOpened && inViewport;
  const { status, days, hours, minutes, seconds } = useCountdown(
    WEDDING_CONTENT.dates.countdownTargetIso,
    WEDDING_CONTENT.dates.eventEndIso,
    isTicking,
  );

  return (
    <div
      ref={containerRef}
      className="countdown"
      data-ticking={isTicking ? 'true' : 'false'}
      aria-live="off"
    >
      <p className="countdown__label">
        {status === 'upcoming'
          ? 'Until the Celebrations Begin · 25 January 2027 (IST)'
          : status === 'ongoing'
            ? 'The Celebrations Are Underway'
            : 'Thank You for Celebrating With Us'}
      </p>

      {status === 'upcoming' ? (
        <div
          className="countdown__grid"
          role="timer"
          aria-label="Time remaining until the wedding"
        >
          <div className="countdown__cell">
            <span className="countdown__value">{pad(days)}</span>
            <span className="countdown__unit">Days</span>
          </div>
          <div className="countdown__cell">
            <span className="countdown__value">{pad(hours)}</span>
            <span className="countdown__unit">Hours</span>
          </div>
          <div className="countdown__cell">
            <span className="countdown__value">{pad(minutes)}</span>
            <span className="countdown__unit">Mins</span>
          </div>
          <div className="countdown__cell">
            <span className="countdown__value">{pad(seconds)}</span>
            <span className="countdown__unit">Secs</span>
          </div>
        </div>
      ) : (
        <p className="countdown__status">
          {status === 'ongoing'
            ? 'Join us at Manglam Resort & Restaurant as we celebrate Akansha & Trishal.'
            : 'Forever began on 25–26 January 2027.'}
        </p>
      )}
    </div>
  );
}
