import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { SectionId } from './content';
import { ChristmasProvider } from './lib/christmas';
import { useChristmas } from './lib/useChristmas';
import { ChristmasToggle } from './components/ChristmasToggle';
import { MusicPlayer } from './components/MusicPlayer';
import { BackToIndex, SectionIndexMenu } from './components/Nav';
import { Dedication } from './sections/Dedication';
import { PersonSection } from './sections/PersonSection';
import { BecauseSection } from './sections/BecauseSection';
import { LettersSection } from './sections/LettersSection';
import { OpenWhenSection } from './sections/OpenWhenSection';
import { AheadSection } from './sections/AheadSection';
import { KeepsakesSection } from './sections/KeepsakesSection';
import { MainLetterSection } from './sections/MainLetterSection';

const SECTIONS_MAP: Record<
  Exclude<SectionId, 'dedication'>,
  React.ComponentType<{ onNavigate: (id: SectionId) => void }>
> = {
  person: PersonSection,
  because: BecauseSection,
  letters: LettersSection,
  openwhen: OpenWhenSection,
  ahead: AheadSection,
  keepsakes: KeepsakesSection,
  mainletter: MainLetterSection,
};

const VALID_SECTION_IDS: SectionId[] = [
  'dedication',
  'person',
  'because',
  'letters',
  'openwhen',
  'ahead',
  'keepsakes',
  'mainletter',
];

function readHash(): SectionId {
  const hash = window.location.hash.slice(1).trim().toLowerCase();

  return VALID_SECTION_IDS.includes(hash as SectionId)
    ? (hash as SectionId)
    : 'dedication';
}

function writeHash(id: SectionId) {
  const url = new URL(window.location.href);
  url.hash = id === 'dedication' ? '' : id;

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.pushState({ section: id }, '', nextUrl);
  }
}

export default function App() {
  return (
    <ChristmasProvider>
      <Shell />
    </ChristmasProvider>
  );
}

function Shell() {
  const { christmas, seasonProgress } = useChristmas();
  const [current, setCurrent] = useState<SectionId>(readHash);
  const currentRef = useRef<SectionId>(current);

  const overlayRef = useRef<HTMLDivElement>(null);
  const [transitioning, setTransitioning] = useState(false);
  const transitioningRef = useRef(false);

  const routeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const routeTargetRef = useRef<SectionId | null>(null);
  const routeTokenRef = useRef(0);

  const commitRoute = useCallback((id: SectionId) => {
    currentRef.current = id;
    setCurrent(id);
  }, []);

  const navigate = useCallback((id: SectionId) => {
    if (!VALID_SECTION_IDS.includes(id)) return;

    if (transitioningRef.current && routeTargetRef.current === id) return;

    if (id === currentRef.current && !transitioningRef.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Invalidate and stop any older transition before starting this route.
    const token = ++routeTokenRef.current;
    routeTimelineRef.current?.kill();
    routeTimelineRef.current = null;

    routeTargetRef.current = id;
    transitioningRef.current = true;
    setTransitioning(true);

    const overlay = overlayRef.current;

    if (!overlay) {
      commitRoute(id);
      writeHash(id);
      window.scrollTo({ top: 0, behavior: 'auto' });
      routeTargetRef.current = null;
      transitioningRef.current = false;
      setTransitioning(false);
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const duration = reducedMotion ? 0.01 : 0.35;

    gsap.killTweensOf(overlay);
    gsap.set(overlay, { pointerEvents: 'auto' });

    const timeline = gsap.timeline({
      onComplete: () => {
        if (routeTokenRef.current !== token) return;

        routeTargetRef.current = null;
        transitioningRef.current = false;
        routeTimelineRef.current = null;
        setTransitioning(false);
      },
    });

    routeTimelineRef.current = timeline;

    timeline
      .to(overlay, { opacity: 1, duration, ease: 'power2.in' })
      .call(() => {
        if (routeTokenRef.current !== token) return;

        commitRoute(id);
        writeHash(id);
        window.scrollTo({ top: 0, behavior: 'auto' });
      })
      .to(overlay, {
        opacity: 0,
        duration,
        delay: 0.12,
        ease: 'power2.out',
      })
      .set(overlay, { pointerEvents: 'none' });
  }, [commitRoute]);

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const next = readHash();

      // Ignore the URL event for the destination already being animated.
      if (transitioningRef.current && next === routeTargetRef.current) return;
      if (next === currentRef.current && !transitioningRef.current) return;

      // Back/Forward or an external hash edit supersedes pending animation.
      ++routeTokenRef.current;
      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;

      routeTargetRef.current = null;
      transitioningRef.current = false;
      setTransitioning(false);

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
        gsap.set(overlayRef.current, {
          opacity: 0,
          pointerEvents: 'none',
        });
      }

      commitRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncRouteFromLocation);
    window.addEventListener('popstate', syncRouteFromLocation);

    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation);
      window.removeEventListener('popstate', syncRouteFromLocation);

      ++routeTokenRef.current;
      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;
      routeTargetRef.current = null;
      transitioningRef.current = false;
    };
  }, [commitRoute]);

  const SectionComp =
    current !== 'dedication'
      ? SECTIONS_MAP[current as Exclude<SectionId, 'dedication'>]
      : null;

  return (
    <div className="relative">
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] pointer-events-none bg-emerald-deep"
        style={{ opacity: 0 }}
        data-transitioning={transitioning}
        aria-hidden
      />

      {current === 'dedication' ? (
        <Dedication
          onNavigate={navigate}
          christmas={christmas}
          seasonProgress={seasonProgress}
        />
      ) : (
        <>
          <BackToIndex onNavigate={navigate} />
          <SectionIndexMenu current={current} onNavigate={navigate} />
          <main key={current} className="section-screen" aria-live="polite">
            {SectionComp && <SectionComp onNavigate={navigate} />}
          </main>
        </>
      )}

      {current === 'dedication' && (
        <SectionIndexMenu current={current} onNavigate={navigate} />
      )}

      <ChristmasToggle />
      <MusicPlayer />
    </div>
  );
}
