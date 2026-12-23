import { useEffect, useMemo } from 'react';

interface PetalShowerProps {
  active: boolean;
  onComplete: () => void;
}

const PETAL_COLORS = [
  'var(--gold)',
  'var(--accent-mid)',
  'var(--text-main)',
  'var(--accent-soft)',
];

export function PetalShower({ active, onComplete }: PetalShowerProps) {
  const petals = useMemo(() => {
    return Array.from({ length: 24 }, (_, idx) => {
      const left = ((idx * 37) % 94) + 3;
      const delay = (idx % 8) * 140;
      const duration = 2900 + (idx % 5) * 320;
      const size = 9 + (idx % 4) * 3;
      const drift = (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 10);
      const spin = (idx % 2 === 0 ? 1 : -1) * (180 + (idx % 4) * 65);
      const color = PETAL_COLORS[idx % PETAL_COLORS.length];
      return { id: idx, left, delay, duration, size, drift, spin, color };
    });
  }, []);

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(onComplete, 4800);
    return () => window.clearTimeout(timer);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="petal-shower" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal"
          style={
            {
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.35)}px`,
              backgroundColor: petal.color,
              animationDelay: `${petal.delay}ms`,
              animationDuration: `${petal.duration}ms`,
              '--drift': `${petal.drift}px`,
              '--spin': `${petal.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
