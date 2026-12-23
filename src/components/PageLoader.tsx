import { useEffect, useState } from 'react';
import { ASSETS } from '../config/assets';

interface PageLoaderProps {
  onReady: () => void;
}

/**
 * Minimal heirloom loader screen displayed briefly while fonts and the
 * opening Ganesh Ji artwork finish loading. Guaranteed to dismiss cleanly
 * on load completion or after a short safety timeout so guests are never blocked.
 */
export function PageLoader({ onReady }: PageLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>('visible');

  useEffect(() => {
    let settled = false;
    let fadeTimer: number | null = null;
    let unmountTimer: number | null = null;

    const finish = () => {
      if (settled) return;
      settled = true;
      onReady();
      setPhase('leaving');
      unmountTimer = window.setTimeout(() => setPhase('gone'), 460);
    };

    const waitForFonts =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const waitForWindowLoad =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true });
          });

    const waitForOpeningArt = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = ASSETS.ganeshJi;
      if (img.complete) resolve();
    });

    // Dismiss once critical assets settle (with a small floor so it doesn't flicker)
    const minDisplay = new Promise<void>((resolve) => {
      fadeTimer = window.setTimeout(resolve, 480);
    });

    void Promise.all([
      waitForFonts,
      waitForWindowLoad,
      waitForOpeningArt,
      minDisplay,
    ]).then(finish);

    // Hard safety cap so slow connections never trap the guest
    const maxTimer = window.setTimeout(finish, 2600);

    return () => {
      settled = true;
      if (fadeTimer !== null) window.clearTimeout(fadeTimer);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
      window.clearTimeout(maxTimer);
    };
  }, [onReady]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`page-loader${phase === 'leaving' ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading wedding invitation"
    >
      <div className="page-loader__inner">
        <p className="page-loader__monogram">A &amp; T</p>
        <div className="page-loader__rule" aria-hidden="true">
          <span className="page-loader__rule-fill" />
        </div>
        <p className="page-loader__label">25–26 January 2027</p>
      </div>
    </div>
  );
}
