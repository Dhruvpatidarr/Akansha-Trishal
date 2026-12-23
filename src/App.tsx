import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { BlessingsSection } from './components/BlessingsSection';
import { CelebrationCarousel } from './components/CelebrationCarousel';
import { FamilySection } from './components/FamilySection';
import { MusicControl } from './components/MusicControl';
import { OpeningSection } from './components/OpeningSection';
import { PageLoader } from './components/PageLoader';
import { PetalShower } from './components/PetalShower';
import { PreWeddingGallery } from './components/PreWeddingGallery';
import { ThankYouSection } from './components/ThankYouSection';
import { VenueSection } from './components/VenueSection';
import { WeddingInvitation } from './components/WeddingInvitation';
import { DEFAULT_THEME_ID, type ThemeId } from './config/themes';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { useReducedMotion } from './hooks/useReducedMotion';

// Enabled automatically in dev, or in production preview builds when
// VITE_ENABLE_THEME_TOOLBAR === 'true'. Stays completely excluded otherwise.
const ENABLE_THEME_TOOLBAR =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_THEME_TOOLBAR === 'true';

const ThemeToolbar = ENABLE_THEME_TOOLBAR
  ? lazy(() =>
      import('./components/ThemeToolbar').then((mod) => ({
        default: mod.ThemeToolbar,
      })),
    )
  : null;

const NAV_ITEMS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#celebrations', label: 'Celebrations' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#families', label: 'Families' },
];

export function App() {
  const reducedMotion = useReducedMotion();
  const music = useBackgroundMusic();
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME_ID);
  const [isReady, setIsReady] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [revealsEnabled, setRevealsEnabled] = useState(false);
  const [showPetals, setShowPetals] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#invitation');
  const [showTapPrompt, setShowTapPrompt] = useState(true);
  const promptDismissedRef = useRef(false);

  const handleLoaderReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const dismissTapPrompt = useCallback(() => {
    if (promptDismissedRef.current) return;
    promptDismissedRef.current = true;
    setShowTapPrompt(false);
  }, []);

  // Apply temporary runtime theme strictly on document root (never persisted)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
  }, [themeId]);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion],
  );

  // Enable scroll-triggered section observers only after the invitation unfolds
  useEffect(() => {
    if (!isOpened) {
      setRevealsEnabled(false);
      return;
    }
    const timer = window.setTimeout(() => setRevealsEnabled(true), 280);
    return () => window.clearTimeout(timer);
  }, [isOpened]);

  // Permanently dismiss "Tap to play" for this page visit once music plays
  useEffect(() => {
    if (music.isPlaying) {
      dismissTapPrompt();
    }
  }, [music.isPlaying, dismissTapPrompt]);

  // Dismiss "Tap to play" as soon as the visitor scrolls away from the opening section
  useEffect(() => {
    const onScrollDismiss = () => {
      if (window.scrollY > 36) {
        dismissTapPrompt();
      }
    };
    window.addEventListener('scroll', onScrollDismiss, { passive: true });
    return () => window.removeEventListener('scroll', onScrollDismiss);
  }, [dismissTapPrompt]);

  const handlePromptActivate = useCallback(() => {
    dismissTapPrompt();
    void music.toggle();
  }, [dismissTapPrompt, music]);

  const handleOpenInvitation = () => {
    if (!isOpened) {
      setIsOpened(true);
      if (!reducedMotion) {
        setShowPetals(true);
      }
      window.setTimeout(() => scrollToSection('invitation'), 220);
    } else {
      scrollToSection('invitation');
    }
  };

  useEffect(() => {
    if (!isOpened) {
      setShowNav(false);
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));

    const onScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.72);
      const probeY = window.scrollY + window.innerHeight * 0.32;
      let current = '#invitation';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = `#${id}`;
        }
      }
      setActiveNav(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpened]);

  return (
    <>
      <nav
        className={`quick-nav${showNav ? ' is-visible' : ''}`}
        aria-label="Invitation sections"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`quick-nav__link${activeNav === item.href ? ' is-active' : ''}`}
            aria-current={activeNav === item.href ? 'location' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <main id="top">
        {/* Section 1 — Shri Ganesh Opening */}
        <OpeningSection
          isOpened={isOpened}
          isReady={isReady}
          onOpen={handleOpenInvitation}
        />

        {/* Unfolding sections 2–7 */}
        <div
          className={`invitation-unfold${isOpened ? ' is-open' : ' is-sealed'}`}
          aria-hidden={!isOpened}
        >
          {/* Section 2 — Main Wedding Invitation */}
          <WeddingInvitation
            isOpened={isOpened}
            revealsEnabled={revealsEnabled}
            onViewCelebrations={() => scrollToSection('celebrations')}
          />

          {/* Section 3 — Wedding Celebrations Carousel */}
          <CelebrationCarousel
            revealsEnabled={revealsEnabled}
            onViewVenue={() => scrollToSection('venue')}
          />

          {/* Section 4 — Pre-Wedding Gallery */}
          <PreWeddingGallery revealsEnabled={revealsEnabled} />

          {/* Section 5 — Wedding Venue */}
          <VenueSection revealsEnabled={revealsEnabled} />

          {/* Section 6 — Blessings & Families */}
          <section id="families" aria-labelledby="blessings-heading">
            <BlessingsSection revealsEnabled={revealsEnabled} />
            <FamilySection revealsEnabled={revealsEnabled} />
          </section>

          {/* Section 7 — Thank You */}
          <ThankYouSection revealsEnabled={revealsEnabled} />
        </div>
      </main>

      <PetalShower
        active={showPetals}
        onComplete={() => setShowPetals(false)}
      />

      <MusicControl
        music={music}
        showTapPrompt={isReady && showTapPrompt}
        onPromptActivate={handlePromptActivate}
      />

      {ThemeToolbar && (
        <Suspense fallback={null}>
          <ThemeToolbar activeTheme={themeId} onSelectTheme={setThemeId} />
        </Suspense>
      )}

      <PageLoader onReady={handleLoaderReady} />
    </>
  );
}
export default App;
