interface GoldDividerProps {
  variant?: 'default' | 'wide' | 'compact';
  className?: string;
}

export function GoldDivider({ variant = 'default', className = '' }: GoldDividerProps) {
  const mod = variant === 'default' ? '' : ` gold-divider--${variant}`;
  return (
    <div className={`gold-divider${mod}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <span className="gold-divider__line" />
      <span className="gold-divider__diamond" />
      <span className="gold-divider__line" />
    </div>
  );
}
