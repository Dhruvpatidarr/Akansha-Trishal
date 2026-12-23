import { ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_CONTENT } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { CalendarActions } from './CalendarActions';
import { GoldDivider } from './GoldDivider';

interface VenueSectionProps {
  revealsEnabled: boolean;
}

export function VenueSection({ revealsEnabled }: VenueSectionProps) {
  const { ref, inView } = useInView<HTMLElement>({ enabled: revealsEnabled });

  return (
    <section
      id="venue"
      ref={ref}
      className="section venue section-seam"
      aria-labelledby="venue-heading"
    >
      <div className="section-inner">
        <div className={`section-header reveal${inView ? ' is-visible' : ''}`}>
          <p className="eyebrow">Where To Join Us</p>
          <h2 id="venue-heading" className="section-title">
            {WEDDING_CONTENT.venue.heading}
          </h2>
          <GoldDivider variant="compact" />
          <p className="section-lead">{WEDDING_CONTENT.venue.description}</p>
        </div>

        <div className={`venue__card reveal reveal--delay-1${inView ? ' is-visible' : ''}`}>
          {/* Subtle architectural contour lines suggesting a map */}
          <svg
            className="venue__contour"
            viewBox="0 0 800 420"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <g fill="none" stroke="var(--gold)" strokeWidth="1">
              <path d="M-40 120 Q180 60 360 150 T840 110" />
              <path d="M-40 210 Q210 140 420 230 T840 190" />
              <path d="M-40 310 Q200 250 400 325 T840 280" />
              <circle cx="400" cy="210" r="90" />
              <circle cx="400" cy="210" r="150" />
            </g>
          </svg>

          <div className="venue__layout">
            <div className="venue__info">
              <div className="venue__pin" aria-hidden="true">
                <MapPin size={22} strokeWidth={1.5} />
              </div>

              <h3 className="venue__name">{WEDDING_CONTENT.venue.name}</h3>
              <p className="venue__note">{WEDDING_CONTENT.venue.note}</p>
            </div>

            <div className="venue__divider" aria-hidden="true" />

            <div className="venue__actions">
              <a
                href={WEDDING_CONTENT.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--solid"
              >
                <span>{WEDDING_CONTENT.venue.directionsLabel}</span>
                <ExternalLink size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>

              <CalendarActions
                label={WEDDING_CONTENT.venue.calendarLabel}
                variant="outline"
                direction="up"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
