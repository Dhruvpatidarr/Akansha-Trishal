import { WEDDING_CONTENT } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { CalendarActions } from './CalendarActions';
import { Countdown } from './Countdown';
import { GoldDivider } from './GoldDivider';

interface WeddingInvitationProps {
  isOpened: boolean;
  revealsEnabled: boolean;
  onViewCelebrations: () => void;
}

export function WeddingInvitation({
  isOpened,
  revealsEnabled,
  onViewCelebrations,
}: WeddingInvitationProps) {
  const { ref, inView } = useInView<HTMLElement>({ enabled: revealsEnabled });

  return (
    <section
      id="invitation"
      ref={ref}
      className="section hero section-seam"
      aria-labelledby="invitation-heading"
    >
      <div className="section-inner">
        <div className={`hero__card reveal${inView ? ' is-visible' : ''}`}>
          <span className="card-corner card-corner--tl" aria-hidden="true" />
          <span className="card-corner card-corner--tr" aria-hidden="true" />
          <span className="card-corner card-corner--bl" aria-hidden="true" />
          <span className="card-corner card-corner--br" aria-hidden="true" />

          <p className="hero__eyebrow" id="invitation-heading">
            {WEDDING_CONTENT.invitation.heading}
          </p>

          <p className="hero__blessing">
            {WEDDING_CONTENT.invitation.blessingLine}
          </p>

          <p className="hero__welcome">
            {WEDDING_CONTENT.invitation.welcomeLine}
          </p>

          <div className="hero__couple">
            <h1 className="hero__name">{WEDDING_CONTENT.couple.bride}</h1>
            <span className="hero__connector">
              {WEDDING_CONTENT.invitation.connector}
            </span>
            <h2 className="hero__name">{WEDDING_CONTENT.couple.groom}</h2>
          </div>

          <GoldDivider variant="wide" />

          <p className="hero__dates">{WEDDING_CONTENT.dates.displayRange}</p>
          <p className="hero__tagline">{WEDDING_CONTENT.dates.tagline}</p>

          <Countdown isOpened={isOpened} />

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--solid"
              onClick={onViewCelebrations}
            >
              {WEDDING_CONTENT.invitation.primaryCta}
            </button>

            <CalendarActions
              label={WEDDING_CONTENT.invitation.secondaryCta}
              variant="outline"
              direction="up"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
