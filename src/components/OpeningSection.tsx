import { useEffect, useState } from 'react';
import { ASSETS } from '../config/assets';
import { WEDDING_CONTENT } from '../config/wedding';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GoldDivider } from './GoldDivider';

interface OpeningSectionProps {
  isOpened: boolean;
  isReady: boolean;
  onOpen: () => void;
}

export function OpeningSection({
  isOpened,
  isReady,
  onOpen,
}: OpeningSectionProps) {
  const reducedMotion = useReducedMotion();
  const [revealStep, setRevealStep] = useState(0);

  useEffect(() => {
    if (!isReady) return;
    if (reducedMotion) {
      setRevealStep(4);
      return;
    }

    const timers = [
      window.setTimeout(() => setRevealStep(1), 400),
      window.setTimeout(() => setRevealStep(2), 1150),
      window.setTimeout(() => setRevealStep(3), 1850),
      window.setTimeout(() => setRevealStep(4), 2300),
    ];

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isReady, reducedMotion]);

  return (
    <section id="opening" className="opening" aria-label="Shri Ganesh Opening">
      <div className="opening__frame">
        <span className="card-corner card-corner--tl" aria-hidden="true" />
        <span className="card-corner card-corner--tr" aria-hidden="true" />
        <span className="card-corner card-corner--bl" aria-hidden="true" />
        <span className="card-corner card-corner--br" aria-hidden="true" />

        <p className="opening__invocation devanagari">
          {WEDDING_CONTENT.opening.invocation}
        </p>

        <div className="opening__art-wrap">
          <div className="opening__art-halo" aria-hidden="true" />
          <img
            src={ASSETS.ganeshJi}
            alt="Lord Ganesha illustration"
            className="opening__art"
            width={900}
            height={985}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <GoldDivider variant="compact" />

        <div className="opening__shloka">
          <p
            className={`opening__shloka-line devanagari${
              revealStep >= 1 ? ' is-shown' : ''
            }`}
          >
            {WEDDING_CONTENT.opening.shlokaLines[0]}
          </p>
          <p
            className={`opening__shloka-line devanagari${
              revealStep >= 2 ? ' is-shown' : ''
            }`}
          >
            {WEDDING_CONTENT.opening.shlokaLines[1]}
          </p>
        </div>

        <p
          className={`opening__meaning${revealStep >= 3 ? ' is-shown' : ''}`}
        >
          {WEDDING_CONTENT.opening.meaning}
        </p>

        <div
          className={`opening__cta-wrap${revealStep >= 4 ? ' is-shown' : ''}`}
        >
          <button
            type="button"
            className="btn btn--solid"
            onClick={onOpen}
          >
            {isOpened
              ? 'SCROLL TO INVITATION'
              : WEDDING_CONTENT.opening.buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
