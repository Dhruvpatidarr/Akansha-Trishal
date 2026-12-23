import { useEffect, useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import { THEME_PALETTES, type ThemeId } from '../config/themes';
import './ThemeToolbar.css';

interface ThemeToolbarProps {
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

/**
 * Temporary development-only floating theme switcher.
 * Strictly lazy-loaded inside `import.meta.env.DEV` so production builds
 * exclude this component and its CSS entirely. Theme selection lives only
 * in React runtime state (no localStorage, sessionStorage, cookies, or URL params).
 */
export function ThemeToolbar({ activeTheme, onSelectTheme }: ThemeToolbarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const currentPalette = THEME_PALETTES.find((t) => t.id === activeTheme);

  return (
    <aside className="dev-theme-toolbar" aria-label="Development theme switcher">
      {open && (
        <div
          className="dev-theme-panel"
          role="dialog"
          aria-label="Choose colour theme"
        >
          <div className="dev-theme-panel__header">
            <span className="dev-theme-panel__title">Dev Themes (Runtime Only)</span>
            <button
              type="button"
              className="dev-theme-panel__close"
              onClick={() => setOpen(false)}
              aria-label="Close theme switcher"
            >
              <X size={15} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <ul className="dev-theme-list">
            {THEME_PALETTES.map((palette) => {
              const isSelected = palette.id === activeTheme;
              return (
                <li key={palette.id}>
                  <button
                    type="button"
                    className={`dev-theme-option${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectTheme(palette.id)}
                  >
                    <span className="dev-theme-option__top">
                      <span className="dev-theme-option__name">{palette.name}</span>
                      {isSelected && (
                        <Check
                          size={14}
                          strokeWidth={2}
                          className="dev-theme-option__check"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="dev-theme-swatches" aria-hidden="true">
                      {palette.swatches.map((hex) => (
                        <span
                          key={`${palette.id}-${hex}`}
                          className="dev-theme-swatch"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <button
        type="button"
        className="dev-theme-toggle"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Collapse theme switcher' : 'Open theme switcher'}
      >
        <Palette size={15} strokeWidth={1.7} aria-hidden="true" />
        <span className="dev-theme-toggle__label">
          {currentPalette ? currentPalette.name.split(' ')[0] : 'Themes'}
        </span>
      </button>
    </aside>
  );
}
