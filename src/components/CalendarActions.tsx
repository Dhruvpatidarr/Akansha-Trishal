import { useEffect, useId, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { buildGoogleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';

interface CalendarActionsProps {
  label: string;
  variant?: 'solid' | 'outline';
  direction?: 'up' | 'down';
}

export function CalendarActions({
  label,
  variant = 'outline',
  direction = 'up',
}: CalendarActionsProps) {
  const [open, setOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const panelId = useId();
  const googleUrl = buildGoogleCalendarUrl();

  // Clear pending close timeout on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleDownloadIcs = () => {
    downloadWeddingIcs();
    setDownloaded(true);

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setDownloaded(false);
      setOpen(false);
    }, 900);
  };

  return (
    <div className="calendar-wrap" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`btn btn--${variant}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <CalendarPlus size={15} strokeWidth={1.6} aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown
          size={14}
          strokeWidth={1.6}
          aria-hidden="true"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 160ms cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={`calendar-menu${direction === 'down' ? ' calendar-menu--down' : ''}${
          open ? ' is-open' : ''
        }`}
      >
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="calendar-menu__item"
          onClick={() => setOpen(false)}
        >
          <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>
            Google Calendar
            <span className="calendar-menu__meta">25–26 Jan 2027 (all-day)</span>
          </span>
        </a>

        <button
          type="button"
          className="calendar-menu__item"
          onClick={handleDownloadIcs}
        >
          <Download size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>
            {downloaded ? 'Event downloaded' : 'Download .ics file'}
            <span className="calendar-menu__meta">Apple, Outlook &amp; others</span>
          </span>
        </button>
      </div>
    </div>
  );
}
