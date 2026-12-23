import { ASSETS } from '../config/assets';
import { WEDDING_CONTENT } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { GoldDivider } from './GoldDivider';

interface BlessingsSectionProps {
  revealsEnabled: boolean;
}

export function BlessingsSection({ revealsEnabled }: BlessingsSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ enabled: revealsEnabled });

  return (
    <div ref={ref} className="section section--ivory blessings">
      <img
        src={ASSETS.shrinathJiBg}
        alt=""
        aria-hidden="true"
        className="blessings__watermark"
        loading="lazy"
        decoding="async"
        width={900}
        height={1200}
      />

      <div className={`section-inner blessings__content reveal${inView ? ' is-visible' : ''}`}>
        <p className="eyebrow">Grace &amp; Guidance</p>
        <h2 id="blessings-heading" className="section-title">
          {WEDDING_CONTENT.blessings.heading}
        </h2>

        <GoldDivider variant="compact" />

        <div className="blessings__groups">
          {WEDDING_CONTENT.blessings.couples.map((couple) => (
            <div key={couple.first} className="blessings__group">
              <p className="blessings__name">{couple.first}</p>
              <p className="blessings__name">{couple.second}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
