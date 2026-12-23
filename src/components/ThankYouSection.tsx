import { ASSETS } from '../config/assets';
import { WEDDING_CONTENT } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { BackToTop } from './BackToTop';
import { GoldDivider } from './GoldDivider';

interface ThankYouSectionProps {
  revealsEnabled: boolean;
}

export function ThankYouSection({ revealsEnabled }: ThankYouSectionProps) {
  const { ref, inView } = useInView<HTMLElement>({ enabled: revealsEnabled });

  return (
    <footer
      id="thank-you"
      ref={ref}
      className="section thank-you section-seam"
      aria-labelledby="thankyou-heading"
    >
      <div className={`section-inner section-header reveal${inView ? ' is-visible' : ''}`}>
        <img
          src={ASSETS.shrinathJi}
          alt="Shrinath Ji illustration"
          className="thank-you__art"
          loading="lazy"
          decoding="async"
          width={860}
          height={1109}
        />

        <p className="eyebrow">With Gratitude</p>
        <h2 id="thankyou-heading" className="section-title">
          {WEDDING_CONTENT.thankYou.heading}
        </h2>

        <GoldDivider variant="compact" />

        <div className="thank-you__messages">
          {WEDDING_CONTENT.thankYou.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <p className="thank-you__signoff">{WEDDING_CONTENT.thankYou.signOff}</p>
        <p className="thank-you__family">{WEDDING_CONTENT.thankYou.family}</p>

        <div className="thank-you__back">
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
