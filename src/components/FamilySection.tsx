import { WEDDING_CONTENT } from '../config/wedding';
import { useInView } from '../hooks/useInView';
import { GoldDivider } from './GoldDivider';

interface FamilySectionProps {
  revealsEnabled: boolean;
}

export function FamilySection({ revealsEnabled }: FamilySectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ enabled: revealsEnabled });
  const { heading, intro, subIntro, brideFamily, groomFamily } =
    WEDDING_CONTENT.families;

  return (
    <div ref={ref} className="section families section-seam">
      <div className="section-inner">
        <div className={`section-header reveal${inView ? ' is-visible' : ''}`}>
          <p className="eyebrow">With Joy</p>
          <h2 id="families-heading" className="section-title">
            {heading}
          </h2>
          <GoldDivider variant="compact" />
          <p className="section-lead">{intro}</p>
          <p className="section-lead" style={{ marginTop: '0.4rem' }}>
            {subIntro}
          </p>
        </div>

        <div className={`families__grid reveal reveal--delay-1${inView ? ' is-visible' : ''}`}>
          <div className="family-card">
            <p className="family-card__label">{brideFamily.label}</p>
            {brideFamily.parents.map((name) => (
              <p key={name} className="family-card__parent">
                {name}
              </p>
            ))}
            <p className="family-card__relation">{brideFamily.relation}</p>
          </div>

          <div className="families__divider-v" aria-hidden="true" />
          <GoldDivider variant="compact" className="families__divider-h" />

          <div className="family-card">
            <p className="family-card__label">{groomFamily.label}</p>
            {groomFamily.parents.map((name) => (
              <p key={name} className="family-card__parent">
                {name}
              </p>
            ))}
            <p className="family-card__relation">{groomFamily.relation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
